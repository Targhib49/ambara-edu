/*
 * A small Express 5 for the JavaScript worker (bundled into
 * public/vendor/worker-server.js by scripts/build-preview-vendor.mjs).
 * Course B's questions `require("express")` and try the app with
 * `request(app)` from the mini supertest beside this file. Nothing listens on
 * a port: a request is handed straight to the app.
 *
 * It copies what real Express 5 prints for the parts the course uses: routing
 * with :params, *wildcards and {optional} parts, routers and mounting,
 * middleware and next(), sync and async errors reaching error handlers, the
 * default 404 and error pages, express.json(), and res.status/set/get/type/
 * send/json/sendStatus/end/redirect/location. The content builder runs every
 * program in real Express too (scripts/content/js-build.ts) and fails if the
 * two print differently, so keep them in step.
 */

export const STATUS_TEXT = {
  200: "OK", 201: "Created", 202: "Accepted", 204: "No Content", 301: "Moved Permanently", 302: "Found",
  303: "See Other", 304: "Not Modified", 307: "Temporary Redirect", 308: "Permanent Redirect",
  400: "Bad Request", 401: "Unauthorized", 403: "Forbidden", 404: "Not Found", 405: "Method Not Allowed",
  409: "Conflict", 410: "Gone", 413: "Payload Too Large", 415: "Unsupported Media Type",
  422: "Unprocessable Entity", 429: "Too Many Requests", 500: "Internal Server Error",
  501: "Not Implemented", 502: "Bad Gateway", 503: "Service Unavailable", 504: "Gateway Timeout",
};

const METHODS = ["get", "post", "put", "patch", "delete", "head", "options"];

let log = { error() {} };
/** The worker passes in the run's console, so Express's error log shows like Node's. */
export function setConsole(c) {
  log = c;
}

// ───────────────────────────────────────────── paths (path-to-regexp 8 syntax)

function escapeRe(s) {
  return s.replace(/[.+?^${}()|[\]\\]/g, "\\$&");
}

/** "/tutors/:id{/:tab}" → a RegExp and its keys. `end` false for use() prefixes. */
function compilePath(path, end) {
  const keys = [];
  let i = 0;
  const parse = (closing) => {
    let re = "";
    while (i < path.length) {
      const c = path[i];
      if (c === closing) {
        i++;
        return re;
      }
      if (c === "{") {
        i++;
        re += "(?:" + parse("}") + ")?";
      } else if (c === ":" || c === "*") {
        const m = /^[A-Za-z_$][\w$]*/.exec(path.slice(i + 1));
        if (!m) throw new TypeError("Missing parameter name at index " + i + ": " + path);
        keys.push({ name: m[0], wildcard: c === "*" });
        re += c === "*" ? "(.+)" : "([^/]+)";
        i += 1 + m[0].length;
      } else if (c === "\\") {
        re += escapeRe(path[i + 1] || "");
        i += 2;
      } else {
        re += escapeRe(c);
        i++;
      }
    }
    if (closing) throw new TypeError("Unexpected end of path: " + path);
    return re;
  };
  let body = parse(null);
  if (body.endsWith("/")) body = body.slice(0, -1);
  const re = new RegExp("^" + body + (end ? "/?$" : "(?:/|$)"), "i");
  return { re, keys };
}

function matchPath(layer, path) {
  if (layer.path === undefined) return { params: {}, matched: "" };
  const m = layer.compiled.re.exec(path);
  if (!m) return null;
  const params = {};
  layer.compiled.keys.forEach((k, idx) => {
    const v = m[idx + 1];
    if (v === undefined) return;
    params[k.name] = k.wildcard ? v.split("/").map(decodeURIComponent) : decodeURIComponent(v);
  });
  let matched = m[0];
  if (!layer.end && matched.endsWith("/")) matched = matched.slice(0, -1);
  return { params, matched };
}

// ───────────────────────────────────────────── query strings ("simple" parser)

function decodeQ(s) {
  try {
    return decodeURIComponent(s.replace(/\+/g, " "));
  } catch {
    return s;
  }
}

export function parseQuery(qs) {
  const out = Object.create(null);
  if (!qs) return out;
  for (const part of qs.split("&")) {
    if (!part) continue;
    const eq = part.indexOf("=");
    const k = decodeQ(eq === -1 ? part : part.slice(0, eq));
    const v = eq === -1 ? "" : decodeQ(part.slice(eq + 1));
    if (!(k in out)) out[k] = v;
    else if (Array.isArray(out[k])) out[k].push(v);
    else out[k] = [out[k], v];
  }
  return out;
}

const splitUrl = (url) => {
  const q = url.indexOf("?");
  return q === -1 ? [url, ""] : [url.slice(0, q), url.slice(q + 1)];
};

// ───────────────────────────────────────────── the router

function callLayer(layer, err, req, res, next) {
  const fn = layer.handle;
  const isErrorHandler = fn.length === 4;
  if (err ? !isErrorHandler : isErrorHandler) return next(err);
  try {
    const ret = err ? fn(err, req, res, next) : fn(req, res, next);
    if (ret && typeof ret.then === "function") {
      ret.then(null, (e) => next(e || new Error("Rejected promise")));
    }
  } catch (e) {
    next(e);
  }
}

function makeRouter() {
  const stack = [];

  function router(req, res, out) {
    let idx = 0;
    const parentUrl = req.url;
    const parentBase = req.baseUrl;
    const parentParams = req.params;
    let removed = "";

    function restore() {
      req.url = parentUrl;
      req.baseUrl = parentBase;
      req.params = parentParams;
    }

    function next(err) {
      if (removed) {
        req.url = parentUrl;
        req.baseUrl = parentBase;
        removed = "";
      }
      if (err === "router") {
        restore();
        return out();
      }
      if (err === "route") err = undefined;
      const [path] = splitUrl(req.url);
      while (idx < stack.length) {
        const layer = stack[idx++];
        const m = matchPath(layer, path);
        if (!m) continue;
        if (layer.route) {
          if (err) continue;
          if (!layer.route.handles(req.method)) continue;
        }
        req.params = Object.assign(Object.create(null), parentParams, m.params);
        if (layer.route) return layer.route.dispatch(req, res, next);
        if (m.matched) {
          removed = m.matched;
          req.baseUrl = parentBase + removed;
          const rest = req.url.slice(removed.length);
          req.url = rest.startsWith("/") ? rest : "/" + rest;
        }
        return callLayer(layer, err, req, res, next);
      }
      restore();
      out(err);
    }
    next();
  }

  function addLayer(path, fns, extra) {
    for (const fn of fns.flat(Infinity)) {
      if (typeof fn !== "function") throw new TypeError("argument handler must be a function");
      stack.push({ path, end: false, compiled: path === undefined ? null : compilePath(path, false), handle: fn, ...extra });
    }
  }

  router.use = function (path, ...fns) {
    if (typeof path === "function" || Array.isArray(path)) {
      fns.unshift(path);
      path = "/";
    }
    addLayer(path === "/" ? undefined : path, fns);
    return router;
  };

  router.route = function (path) {
    const route = makeRoute(path);
    stack.push({ path, end: true, compiled: compilePath(path, true), route });
    return route;
  };

  for (const method of [...METHODS, "all"]) {
    router[method] = function (path, ...fns) {
      router.route(path)[method](...fns);
      return router;
    };
  }
  return router;
}

function makeRoute(path) {
  const handlers = [];
  const methods = new Set();
  const route = {
    path,
    handles(method) {
      const m = method.toLowerCase();
      return methods.has("all") || methods.has(m) || (m === "head" && methods.has("get"));
    },
    dispatch(req, res, done) {
      let idx = 0;
      const method = req.method.toLowerCase();
      const next = (err) => {
        if (err === "route") return done();
        if (err === "router") return done(err);
        while (idx < handlers.length) {
          const h = handlers[idx++];
          if (h.method !== "all" && h.method !== method && !(method === "head" && h.method === "get")) continue;
          return callLayer(h, err, req, res, next);
        }
        done(err);
      };
      next();
    },
  };
  for (const method of [...METHODS, "all"]) {
    route[method] = function (...fns) {
      for (const fn of fns.flat(Infinity)) {
        if (typeof fn !== "function") throw new TypeError("Route." + method + "() requires a callback function");
        handlers.push({ method, handle: fn });
      }
      methods.add(method);
      return route;
    };
  }
  return route;
}

// ───────────────────────────────────────────── the final handler (404 and errors)

const escapeHtml = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

function page(message) {
  const body = escapeHtml(message).replace(/\n/g, "<br>").replace(/ {2}/g, " &nbsp;");
  return '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<title>Error</title>\n</head>\n<body>\n<pre>' + body + "</pre>\n</body>\n</html>\n";
}

function finalHandler(req, res) {
  return (err) => {
    if (res.headersSent) return;
    let status, message;
    if (err) {
      const s = err.status || err.statusCode;
      status = typeof s === "number" && s >= 400 && s < 600 ? s : 500;
      message = err.stack || String(err);
      log.error(message);
    } else {
      status = 404;
      message = "Cannot " + req.method + " " + splitUrl(req.originalUrl)[0];
    }
    res.statusCode = status;
    res._headers = {};
    res.set("Content-Security-Policy", "default-src 'none'");
    res.set("X-Content-Type-Options", "nosniff");
    res.set("Content-Type", "text/html; charset=utf-8");
    res._finish(page(message));
  };
}

// ───────────────────────────────────────────── request and response

const TYPES = { json: "application/json", html: "text/html", text: "text/plain", txt: "text/plain", js: "text/javascript", css: "text/css", xml: "application/xml", bin: "application/octet-stream" };

function contentType(value) {
  let t = String(value);
  if (!t.includes("/")) t = TYPES[t.replace(/^\./, "")] || "application/octet-stream";
  if (!/charset=/i.test(t) && (/^text\//.test(t) || /^application\/(json|javascript)/.test(t))) t += "; charset=utf-8";
  return t;
}

function makeRequest(app, init) {
  const headers = {};
  for (const [k, v] of Object.entries(init.headers || {})) headers[k.toLowerCase()] = v;
  const req = {
    app,
    method: init.method.toUpperCase(),
    url: init.url,
    originalUrl: init.url,
    baseUrl: "",
    params: Object.create(null),
    headers,
    rawBody: init.body,
    body: undefined,
    get(name) {
      const n = String(name).toLowerCase();
      if (n === "referer" || n === "referrer") return headers.referer || headers.referrer;
      return headers[n];
    },
  };
  req.header = req.get;
  Object.defineProperty(req, "path", { get: () => splitUrl(req.url)[0], enumerable: true });
  const query = parseQuery(splitUrl(init.url)[1]);
  Object.defineProperty(req, "query", { get: () => query, enumerable: true });
  return req;
}

function serializeCookie(name, val, opt) {
  let str = name + "=" + encodeURIComponent(val);
  if (opt.maxAge != null) str += "; Max-Age=" + Math.floor(opt.maxAge);
  if (opt.domain) str += "; Domain=" + opt.domain;
  if (opt.path) str += "; Path=" + opt.path;
  if (opt.expires) str += "; Expires=" + opt.expires.toUTCString();
  if (opt.httpOnly) str += "; HttpOnly";
  if (opt.secure) str += "; Secure";
  if (opt.partitioned) str += "; Partitioned";
  if (opt.priority) str += "; Priority=" + { low: "Low", medium: "Medium", high: "High" }[String(opt.priority).toLowerCase()];
  if (opt.sameSite) {
    const ss = typeof opt.sameSite === "string" ? opt.sameSite.toLowerCase() : opt.sameSite;
    const out = { true: "Strict", lax: "Lax", strict: "Strict", none: "None" }[String(ss)];
    if (!out) throw new TypeError("option sameSite is invalid");
    str += "; SameSite=" + out;
  }
  return str;
}

function makeResponse(app, req, done) {
  const res = {
    app,
    req,
    statusCode: 200,
    locals: Object.create(null),
    headersSent: false,
    _headers: {},
    status(code) {
      res.statusCode = code;
      return res;
    },
    set(field, value) {
      if (typeof field === "object") {
        for (const k of Object.keys(field)) res.set(k, field[k]);
        return res;
      }
      if (res.headersSent) throw headersSentError();
      let v = Array.isArray(value) ? value.map(String) : String(value);
      if (field.toLowerCase() === "content-type") v = contentType(v);
      res._headers[field.toLowerCase()] = { name: field, value: v };
      return res;
    },
    get(field) {
      return res._headers[field.toLowerCase()]?.value;
    },
    append(field, val) {
      const prev = res.get(field);
      let value = val;
      if (prev) value = Array.isArray(prev) ? prev.concat(val) : Array.isArray(val) ? [prev].concat(val) : [prev, val];
      return res.set(field, value);
    },
    // As Express 5's res.cookie, with the cookie package's serialize (no signed cookies).
    cookie(name, value, options) {
      const opts = { ...options };
      if (opts.signed) throw new Error('cookieParser("secret") required for signed cookies');
      const val = typeof value === "object" ? "j:" + JSON.stringify(value) : String(value);
      if (opts.maxAge != null) {
        const maxAge = opts.maxAge - 0;
        if (!isNaN(maxAge)) {
          opts.expires = new Date(Date.now() + maxAge);
          opts.maxAge = Math.floor(maxAge / 1000);
        }
      }
      if (opts.path == null) opts.path = "/";
      return res.append("Set-Cookie", serializeCookie(name, val, opts));
    },
    clearCookie(name, options) {
      const opts = { path: "/", ...options, expires: new Date(1) };
      delete opts.maxAge;
      return res.cookie(name, "", opts);
    },
    type(t) {
      return res.set("Content-Type", t);
    },
    location(url) {
      return res.set("Location", url);
    },
    send(body) {
      if (res.headersSent) throw headersSentError();
      let chunk = body;
      if (chunk === null || chunk === undefined) chunk = "";
      else if (typeof chunk === "string") {
        if (!res.get("content-type")) res.type("html");
      } else return res.json(chunk);
      if (res.statusCode === 204 || res.statusCode === 304) {
        delete res._headers["content-type"];
        chunk = "";
      }
      res._finish(chunk);
      return res;
    },
    json(obj) {
      const body = JSON.stringify(obj);
      if (!res.get("content-type")) res.set("Content-Type", "application/json");
      return res.send(body === undefined ? "" : body);
    },
    sendStatus(code) {
      res.statusCode = code;
      res.type("text");
      return res.send(STATUS_TEXT[code] || String(code));
    },
    redirect(a, b) {
      const [status, url] = typeof a === "number" ? [a, b] : [302, a];
      res.statusCode = status;
      res.location(url);
      res.type("text");
      return res.send((STATUS_TEXT[status] || "Redirect") + ". Redirecting to " + url);
    },
    end(chunk) {
      if (res.headersSent) return res;
      res._finish(chunk === undefined ? "" : String(chunk));
      return res;
    },
    _finish(text) {
      res.headersSent = true;
      done(res, text);
    },
  };
  res.header = res.set;
  return res;
}

function headersSentError() {
  const e = new Error("Cannot set headers after they are sent to the client");
  e.code = "ERR_HTTP_HEADERS_SENT";
  return e;
}

// ───────────────────────────────────────────── express()

export default function express() {
  const router = makeRouter();
  const settings = Object.create(null);
  settings.env = "development";
  settings["x-powered-by"] = true;
  const app = function (req, res, next) {
    router(req, res, next || finalHandler(req, res));
  };
  app.locals = Object.create(null);
  app.settings = settings;
  app.set = (name, value) => {
    settings[name] = value;
    return app;
  };
  app.enable = (name) => app.set(name, true);
  app.disable = (name) => app.set(name, false);
  app.use = (...a) => {
    router.use(...a);
    return app;
  };
  app.route = (path) => router.route(path);
  app.all = (...a) => (router.all(...a), app);
  for (const method of METHODS) {
    app[method] = (...a) => {
      if (method === "get" && a.length === 1 && typeof a[0] === "string") return settings[a[0]];
      router[method](...a);
      return app;
    };
  }
  app.listen = () => {
    throw new Error("app.listen() can't open a port in the browser: try your app with request(app) from supertest instead.");
  };
  app.__isApp = true;
  /** Used by the mini supertest: runs one request through the app. */
  app.__handle = (init) =>
    new Promise((resolve) => {
      const req = makeRequest(app, init);
      const res = makeResponse(app, req, (r, text) => resolve({ res: r, text }));
      req.res = res;
      app(req, res);
    });
  return app;
}

// ───────────────────────────────────────────── express.json()

function strictSyntaxError(str, char) {
  const index = str.indexOf(char);
  let partial = "";
  if (index !== -1) {
    partial = str.substring(0, index) + "#";
    for (let i = index + 1; i < str.length; i++) partial += "#";
  }
  try {
    JSON.parse(partial);
    return new SyntaxError("strict violation");
  } catch (e) {
    return new SyntaxError(e.message.replace(/#+/g, (p) => str.substring(index, index + p.length)));
  }
}

// Like the bytes package: 1024, "100kb", "1mb" (units of 1024).
function parseLimit(limit) {
  if (typeof limit === "number") return limit;
  const m = /^\s*(\d+(?:\.\d+)?)\s*(b|kb|mb|gb)?\s*$/i.exec(String(limit));
  if (!m) return 102400;
  const unit = { b: 1, kb: 1024, mb: 1024 ** 2, gb: 1024 ** 3 }[(m[2] || "b").toLowerCase()];
  return Math.floor(Number(m[1]) * unit);
}

express.json = function json(options = {}) {
  const strict = options.strict !== false;
  const limit = parseLimit(options.limit ?? "100kb");
  return function jsonParser(req, res, next) {
    if (req._body) return next();
    const type = (req.headers["content-type"] || "").split(";")[0].trim().toLowerCase();
    const raw = req.rawBody;
    if (raw === undefined || raw === "" || !(type === "application/json" || /^application\/[^/]+\+json$/.test(type))) return next();
    req._body = true;
    const length = new TextEncoder().encode(raw).length;
    if (length > limit) {
      const err = new Error("request entity too large");
      Object.assign(err, { status: 413, statusCode: 413, expose: true, type: "entity.too.large", limit, length, expected: length });
      return next(err);
    }
    if (strict) {
      const first = /^[\x20\x09\x0a\x0d]*([^\x20\x09\x0a\x0d])/.exec(raw);
      if (first && first[1] !== "{" && first[1] !== "[") return next(parseError(strictSyntaxError(raw, first[1]), raw));
    }
    try {
      req.body = JSON.parse(raw);
    } catch (e) {
      return next(parseError(e, raw));
    }
    next();
  };
};

// Like type-is: "text/plain", "text/*", "*/*", "+json", or a function of req.
function typeMatches(req, wanted) {
  if (typeof wanted === "function") return Boolean(wanted(req));
  const type = (req.headers["content-type"] || "").split(";")[0].trim().toLowerCase();
  if (!type) return false;
  return [].concat(wanted).some((w) => {
    w = String(w).toLowerCase();
    if (w === "*/*") return true;
    if (w.startsWith("+")) return type.endsWith(w);
    if (w.endsWith("/*")) return type.startsWith(w.slice(0, -1));
    if (!w.includes("/")) return type === "application/" + w || type.endsWith("/" + w);
    return type === w;
  });
}

/** express.text(): the body as a string, e.g. to check a webhook's signature on the exact bytes sent. */
express.text = function text(options = {}) {
  const limit = parseLimit(options.limit ?? "100kb");
  const wanted = options.type ?? "text/plain";
  return function textParser(req, res, next) {
    if (req._body) return next();
    const raw = req.rawBody;
    if (raw === undefined || !typeMatches(req, wanted)) return next();
    req._body = true;
    const length = new TextEncoder().encode(raw).length;
    if (length > limit) {
      const err = new Error("request entity too large");
      Object.assign(err, { status: 413, statusCode: 413, expose: true, type: "entity.too.large", limit, length, expected: length });
      return next(err);
    }
    req.body = raw;
    next();
  };
};

function parseError(e, raw) {
  const err = new SyntaxError(e.message);
  err.status = 400;
  err.statusCode = 400;
  err.expose = true;
  err.type = "entity.parse.failed";
  err.body = raw;
  return err;
}

express.Router = function Router() {
  return makeRouter();
};
express.STATUS_CODES = STATUS_TEXT;
