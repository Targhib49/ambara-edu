/*
 * A small supertest for the JavaScript worker: `await request(app).get("/x")`
 * hands the request straight to a mini Express app (./express.js) and gives
 * back a response shaped like superagent's: status, text, body (parsed JSON,
 * or {} for other types), type, headers. Like supertest it doesn't follow
 * redirects or reject on 4xx/5xx; .expect(status) and .expect(header, value)
 * reject the way supertest does when they don't hold.
 */
import { STATUS_TEXT } from "./express.js";

const label = (s) => s + ' "' + (STATUS_TEXT[s] || "unknown") + '"';

function buildResponse(res, text, app) {
  const headers = {};
  // Node joins repeated headers with ", ", except Set-Cookie, which is always an array.
  for (const [key, { value }] of Object.entries(res._headers)) {
    headers[key] = key === "set-cookie" ? [].concat(value) : Array.isArray(value) ? value.join(", ") : value;
  }
  if (app.settings["x-powered-by"]) headers["x-powered-by"] = "Express";
  if (text !== "" || res.statusCode !== 204) headers["content-length"] = String(new TextEncoder().encode(text).length);
  const ct = headers["content-type"] || "";
  const type = ct.split(";")[0].trim();
  const charset = /charset=([^;]+)/i.exec(ct)?.[1];
  let body = {};
  if (type === "application/json" || /\+json$/.test(type)) body = text && JSON.parse(text);
  const status = res.statusCode;
  const cls = Math.floor(status / 100);
  return {
    status,
    statusCode: status,
    text,
    body,
    type,
    charset,
    headers,
    header: headers,
    ok: cls === 2,
    redirect: [301, 302, 303, 305, 307, 308].includes(status),
    clientError: cls === 4,
    serverError: cls === 5,
    notFound: status === 404,
    get: (field) => headers[String(field).toLowerCase()],
  };
}

class Test {
  constructor(app, method, url) {
    this.app = app;
    this.method = method;
    this.url = url;
    this.headers = {};
    this.body = undefined;
    this.expectations = [];
    this.promise = null;
  }
  set(field, value) {
    if (typeof field === "object") for (const k of Object.keys(field)) this.set(k, field[k]);
    else this.headers[field.toLowerCase()] = String(value);
    return this;
  }
  type(t) {
    const map = { json: "application/json", form: "application/x-www-form-urlencoded", html: "text/html", text: "text/plain" };
    return this.set("Content-Type", map[t] || t);
  }
  query(q) {
    const qs = typeof q === "string" ? q : new URLSearchParams(q).toString();
    if (qs) this.url += (this.url.includes("?") ? "&" : "?") + qs;
    return this;
  }
  send(data) {
    if (data !== null && typeof data === "object") {
      if (!this.headers["content-type"]) this.type("json");
      this.body = JSON.stringify(data);
    } else {
      if (!this.headers["content-type"]) this.type("form");
      this.body = String(data);
    }
    return this;
  }
  expect(a, b) {
    this.expectations.push([a, b]);
    return this;
  }
  run() {
    if (!this.promise) {
      if (typeof this.app.__handle !== "function") throw new TypeError("request() expects an Express app made with express()");
      this.promise = this.app
        .__handle({ method: this.method, url: this.url, headers: this.headers, body: this.body })
        .then(({ res, text }) => {
          const r = buildResponse(res, text, this.app);
          for (const [a, b] of this.expectations) {
            if (typeof a === "number") {
              if (r.status !== a) throw new Error("expected " + label(a) + ", got " + label(r.status));
              if (b !== undefined) checkBody(r, b);
            } else if (typeof a === "string") {
              const got = r.headers[a.toLowerCase()];
              if (got === undefined) throw new Error('expected "' + a + '" header field');
              if (b instanceof RegExp ? !b.test(got) : got != b) throw new Error('expected "' + a + '" of "' + b + '", got "' + got + '"');
            } else if (typeof a === "function") a(r);
            else checkBody(r, a);
          }
          return r;
        });
    }
    return this.promise;
  }
  then(resolve, reject) {
    return this.run().then(resolve, reject);
  }
  catch(reject) {
    return this.run().catch(reject);
  }
}

function checkBody(r, want) {
  if (typeof want === "string") {
    if (r.text !== want) throw new Error("expected " + JSON.stringify(want) + " response body, got " + JSON.stringify(r.text));
  } else if (want instanceof RegExp) {
    if (!want.test(r.text)) throw new Error("expected body " + JSON.stringify(r.text) + " to match " + want);
  } else if (JSON.stringify(r.body) !== JSON.stringify(want)) {
    throw new Error("expected " + JSON.stringify(want) + " response body, got " + JSON.stringify(r.body));
  }
}

export default function request(app) {
  const agent = {};
  for (const m of ["get", "post", "put", "patch", "delete", "head", "options"]) agent[m] = (url) => new Test(app, m.toUpperCase(), url);
  agent.del = agent.delete;
  return agent;
}
