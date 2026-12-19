/*
 * Runs a student's JavaScript off the main thread (src/lib/js/runner.ts is its
 * client). The code arrives already transpiled (TypeScript and ES modules are
 * handled by sucrase on the page). console.* output is formatted the way Node
 * prints it (public/js-inspect.js), because the course's expected outputs come
 * from Node.
 *
 * require("express"), require("supertest") and require("zod") (or the same
 * as imports) load public/vendor/worker-server.js the first time: a small
 * Express 5 and supertest, and the real Zod, for the backend course.
 *
 * A run ends when the code has finished and no timers are left. Promises and
 * top-level await work (the code runs inside an async function). A run that
 * keeps timers alive forever is cut off by the page, which kills this worker.
 *
 * Message in:  { id, code, stdin }
 * Message out: { id, lines: [{ stream: "stdout" | "stderr", text }], error }
 */
importScripts("/js-inspect.js");

var format = self.__jsInspect.format;
var AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
var realSetTimeout = self.setTimeout.bind(self);
var realClearTimeout = self.clearTimeout.bind(self);
var realSetInterval = self.setInterval.bind(self);
var realClearInterval = self.clearInterval.bind(self);

function describeError(e) {
  if (e && typeof e === "object" && "message" in e) return "Uncaught " + (e.name || "Error") + ": " + e.message;
  return "Uncaught " + format([e]);
}

self.onmessage = async function (event) {
  var msg = event.data;
  var lines = [];
  var error = null;
  var timers = new Set();
  var stdinLines = String(msg.stdin || "").split("\n");
  if (stdinLines.length && stdinLines[stdinLines.length - 1] === "") stdinLines.pop();

  function out(stream) {
    return function () {
      lines.push({ stream: stream, text: format(Array.prototype.slice.call(arguments)) });
    };
  }
  var cons = {
    log: out("stdout"),
    info: out("stdout"),
    debug: out("stdout"),
    error: out("stderr"),
    warn: out("stderr"),
    table: out("stdout"),
    dir: out("stdout"),
  };
  var env = {
    console: cons,
    setTimeout: function (fn, ms) {
      var args = Array.prototype.slice.call(arguments, 2);
      var h = realSetTimeout(function () {
        timers.delete(h);
        try {
          fn.apply(null, args);
        } catch (e) {
          if (!error) error = describeError(e);
        }
      }, ms);
      timers.add(h);
      return h;
    },
    clearTimeout: function (h) {
      timers.delete(h);
      realClearTimeout(h);
    },
    setInterval: function (fn, ms) {
      var args = Array.prototype.slice.call(arguments, 2);
      var h = realSetInterval(function () {
        try {
          fn.apply(null, args);
        } catch (e) {
          if (!error) error = describeError(e);
          timers.delete(h);
          realClearInterval(h);
        }
      }, ms);
      timers.add(h);
      return h;
    },
    clearInterval: function (h) {
      timers.delete(h);
      realClearInterval(h);
    },
    // Web Crypto, with each crypto.subtle call counted like a timer, because
    // it settles on a later task and the run would otherwise end first.
    crypto: self.crypto && {
      getRandomValues: self.crypto.getRandomValues.bind(self.crypto),
      randomUUID: self.crypto.randomUUID && self.crypto.randomUUID.bind(self.crypto),
      subtle: new Proxy(self.crypto.subtle, {
        get: function (target, prop) {
          var value = target[prop];
          if (typeof value !== "function") return value;
          return function () {
            var token = {};
            timers.add(token);
            var done = function () {
              timers.delete(token);
            };
            var p = value.apply(target, arguments);
            p.then(done, done);
            return p;
          };
        },
      }),
    },
    // Reads the next line of the test's input, or null when there is none.
    readline: function () {
      return stdinLines.length ? stdinLines.shift() : null;
    },
    exports: {},
    module: { exports: {} },
    require: function (name) {
      if (name === "express" || name === "supertest" || name === "zod") {
        if (!self.__ambaraServer) importScripts("/vendor/worker-server.js");
        self.__ambaraServer.setConsole(cons);
        return self.__ambaraServer.modules[name];
      }
      throw new Error("require('" + name + "') isn't available here: write everything in this one file.");
    },
  };

  var rejected = function (ev) {
    ev.preventDefault();
    if (!error) error = describeError(ev.reason);
  };
  self.addEventListener("unhandledrejection", rejected);
  try {
    var names = Object.keys(env);
    var fn = new AsyncFunction(names.join(","), msg.code);
    await fn.apply(undefined, names.map(function (n) { return env[n]; }));
  } catch (e) {
    error = describeError(e);
  }
  // Let pending promise callbacks and timers finish.
  for (;;) {
    await new Promise(function (r) { realSetTimeout(r, 0); });
    if (timers.size === 0 || error) break;
    await new Promise(function (r) { realSetTimeout(r, 15); });
  }
  timers.forEach(function (h) {
    realClearTimeout(h);
    realClearInterval(h);
  });
  self.removeEventListener("unhandledrejection", rejected);
  self.postMessage({ id: msg.id, lines: lines, error: error });
};

self.postMessage({ kind: "ready" });
