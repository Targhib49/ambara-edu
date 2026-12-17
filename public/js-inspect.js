/*
 * A small copy of Node's console.log formatting (util.formatWithOptions /
 * util.inspect with the default options: depth 2, breakLength 80, compact 3).
 *
 * Student JavaScript runs in the browser (public/js-worker.js and the web
 * preview iframe), but the course's answer keys come from real Node runs, so
 * what a student's program prints here has to match what Node prints.
 * scripts/check-js-inspect.ts runs every program of the course under both and
 * refuses any difference, so this file only has to cover what the course logs.
 *
 * Loaded as a classic script: it sets self.__jsInspect = { format, inspect }.
 */
(function (root) {
  "use strict";

  var BREAK = 80;
  var COMPACT = 3;
  var DEPTH = 2;
  var MAX_ARRAY = 100;

  function quote(str) {
    var q = "'";
    if (str.indexOf("'") !== -1) {
      if (str.indexOf('"') === -1) q = '"';
      else if (str.indexOf("`") === -1 && str.indexOf("${") === -1) q = "`";
    }
    var out = "";
    for (var i = 0; i < str.length; i++) {
      var c = str[i];
      var code = str.charCodeAt(i);
      if (c === q || c === "\\") out += "\\" + c;
      else if (c === "\n") out += "\\n";
      else if (c === "\t") out += "\\t";
      else if (c === "\r") out += "\\r";
      else if (c === "\b") out += "\\b";
      else if (c === "\f") out += "\\f";
      else if (c === "\v") out += "\\v";
      else if (code < 0x20 || code === 0x7f) out += "\\x" + (code < 16 ? "0" : "") + code.toString(16).toUpperCase();
      else out += c;
    }
    return q + out + q;
  }

  function keyName(key) {
    if (typeof key === "symbol") return "[" + key.toString() + "]";
    if (/^[a-zA-Z_][a-zA-Z_0-9]*$/.test(key)) return key;
    return quote(key);
  }

  function fnName(fn) {
    var src = "";
    try {
      src = Function.prototype.toString.call(fn);
    } catch {
      src = "";
    }
    if (/^class\b/.test(src)) {
      var base = "[class " + (fn.name || "(anonymous)");
      var parent = Object.getPrototypeOf(fn);
      if (parent && parent !== Function.prototype && parent.name) base += " extends " + parent.name;
      return base + "]";
    }
    var kind = "Function";
    var ctor = fn.constructor && fn.constructor.name;
    if (ctor === "AsyncFunction" || ctor === "GeneratorFunction" || ctor === "AsyncGeneratorFunction") kind = ctor;
    return "[" + kind + (fn.name ? ": " + fn.name : " (anonymous)") + "]";
  }

  function ctorName(obj) {
    var proto = Object.getPrototypeOf(obj);
    if (proto === null) return null;
    var desc = Object.getOwnPropertyDescriptor(proto, "constructor");
    if (desc && typeof desc.value === "function" && desc.value.name) return desc.value.name;
    return ctorName(proto);
  }

  function primitive(v, nested) {
    switch (typeof v) {
      case "string":
        return nested ? quote(v) : v;
      case "number":
        return Object.is(v, -0) ? "-0" : String(v);
      case "bigint":
        return String(v) + "n";
      case "boolean":
        return String(v);
      case "undefined":
        return "undefined";
      case "symbol":
        return v.toString();
    }
    return null;
  }

  function isBelowBreakLength(ctx, output, start, base) {
    var total = output.length + start;
    if (total + output.length > BREAK) return false;
    for (var i = 0; i < output.length; i++) {
      total += output[i].length;
      if (total > BREAK) return false;
    }
    return base === "" || base.indexOf("\n") === -1;
  }

  function groupArrayElements(ctx, output, value) {
    var total = 0;
    var maxLength = 0;
    var outputLength = output.length;
    if (ctx.extra) outputLength--;
    var sep = 2;
    var dataLen = new Array(outputLength);
    for (var i = 0; i < outputLength; i++) {
      var len = output[i].length;
      dataLen[i] = len;
      total += len + sep;
      if (maxLength < len) maxLength = len;
    }
    var actualMax = maxLength + sep;
    if (actualMax * 3 + ctx.indent < BREAK && (total / actualMax > 5 || maxLength <= 6)) {
      var averageBias = Math.sqrt(actualMax - total / output.length);
      var biasedMax = Math.max(actualMax - 3 - averageBias, 1);
      var columns = Math.min(
        Math.round(Math.sqrt(2.5 * biasedMax * outputLength) / biasedMax),
        Math.floor((BREAK - ctx.indent) / actualMax),
        COMPACT * 4,
        15
      );
      if (columns <= 1) return output;
      var tmp = [];
      var maxLineLength = [];
      for (var c = 0; c < columns; c++) {
        var lineLength = 0;
        for (var j = c; j < output.length; j += columns) if (dataLen[j] > lineLength) lineLength = dataLen[j];
        maxLineLength.push(lineLength + sep);
      }
      var padStart = true;
      if (value !== undefined) {
        for (var k = 0; k < output.length; k++) {
          if (typeof value[k] !== "number" && typeof value[k] !== "bigint") {
            padStart = false;
            break;
          }
        }
      }
      for (var r = 0; r < outputLength; r += columns) {
        var max = Math.min(r + columns, outputLength);
        var str = "";
        var m = r;
        for (; m < max - 1; m++) {
          var cell = output[m] + ", ";
          str += padStart ? cell.padStart(maxLineLength[m - r], " ") : cell.padEnd(maxLineLength[m - r], " ");
        }
        str += padStart ? output[m].padStart(maxLineLength[m - r] - sep, " ") : output[m];
        tmp.push(str);
      }
      if (ctx.extra) tmp.push(output[outputLength]);
      output = tmp;
    }
    return output;
  }

  function reduceToSingleString(ctx, output, base, braces, isArray, depth, value) {
    var entries = output.length;
    if (isArray && entries > 6) output = groupArrayElements(ctx, output, value);
    if (ctx.currentDepth - depth < COMPACT && entries === output.length) {
      var start = output.length + ctx.indent + braces[0].length + base.length + 10;
      if (isBelowBreakLength(ctx, output, start, base)) {
        var joined = output.join(", ");
        if (joined.indexOf("\n") === -1) return (base ? base + " " : "") + braces[0] + " " + joined + " " + braces[1];
      }
    }
    var ind = "\n" + " ".repeat(ctx.indent);
    return (base ? base + " " : "") + braces[0] + ind + "  " + output.join("," + ind + "  ") + ind + braces[1];
  }

  function formatValue(ctx, v, depth) {
    var p = primitive(v, true);
    if (p !== null) return p;
    if (v === null) return "null";
    if (typeof v === "function" && !Object.keys(v).length) return fnName(v);

    var circ = ctx.seen.indexOf(v);
    if (circ !== -1) {
      var idx = ctx.circular.get(v);
      if (idx === undefined) {
        idx = ctx.circular.size + 1;
        ctx.circular.set(v, idx);
      }
      return "[Circular *" + idx + "]";
    }
    return formatRaw(ctx, v, depth);
  }

  function formatRaw(ctx, v, depth) {
    var name = ctorName(v);
    var keys = Object.keys(v);
    var symbols = Object.getOwnPropertySymbols(v).filter(function (s) {
      return Object.prototype.propertyIsEnumerable.call(v, s);
    });
    var braces;
    var base = "";
    var isArray = false;
    var entries = null; /* formatted entries made before the generic keys */
    var prefix = "";

    if (Array.isArray(v)) {
      isArray = true;
      prefix = name !== "Array" ? (name || "[Array: null prototype]") + "(" + v.length + ") " : "";
      keys = keys.filter(function (k) {
        return !/^(0|[1-9][0-9]*)$/.test(k) || Number(k) >= v.length;
      });
      braces = [prefix + "[", "]"];
      if (v.length === 0 && keys.length === 0 && symbols.length === 0) return braces[0] + "]";
    } else if (v instanceof Map) {
      braces = [(name || "Map") + "(" + v.size + ") {", "}"];
      if (v.size === 0 && !keys.length) return braces[0] + "}";
    } else if (v instanceof Set) {
      braces = [(name || "Set") + "(" + v.size + ") {", "}"];
      if (v.size === 0 && !keys.length) return braces[0] + "}";
    } else if (typeof v === "function") {
      base = fnName(v);
      braces = ["{", "}"];
    } else if (v instanceof Date) {
      var iso = isNaN(v.getTime()) ? "Invalid Date" : v.toISOString();
      if (!keys.length) return iso;
      base = iso;
      braces = ["{", "}"];
    } else if (v instanceof RegExp) {
      var re = RegExp.prototype.toString.call(v);
      if (!keys.length) return re;
      base = re;
      braces = ["{", "}"];
    } else if (v instanceof Error) {
      var stack = (v.name || "Error") + ": " + v.message;
      keys = keys.filter(function (k) {
        return k !== "stack" && k !== "message";
      });
      if (!keys.length) return "[" + stack + "]";
      base = "[" + stack + "]";
      braces = ["{", "}"];
    } else if (v instanceof Promise) {
      braces = ["Promise {", "}"];
      entries = ["<unknown>"];
    } else {
      var tag = v[Symbol.toStringTag];
      if (name === null) prefix = "[Object: null prototype] ";
      else if (name !== "Object") prefix = name + " ";
      if (typeof tag === "string" && tag !== "" && tag !== name) prefix = (name || "Object") + " [" + tag + "] ";
      braces = [prefix + "{", "}"];
      if (keys.length === 0 && symbols.length === 0) return prefix + "{}";
    }

    if (depth > DEPTH) {
      if (isArray) return "[Array]";
      return "[" + (name || "Object") + "]";
    }

    ctx.seen.push(v);
    ctx.currentDepth = depth;
    var output = [];
    var extra = false;
    if (entries) output = entries;
    else if (isArray) {
      var shown = Math.min(v.length, MAX_ARRAY);
      var holes = 0;
      for (var i = 0; i < shown; i++) {
        if (!Object.prototype.hasOwnProperty.call(v, i)) {
          holes++;
          continue;
        }
        if (holes) {
          output.push("<" + holes + " empty item" + (holes > 1 ? "s" : "") + ">");
          holes = 0;
        }
        output.push(formatProp(ctx, v, depth, i, true));
      }
      if (holes) output.push("<" + holes + " empty item" + (holes > 1 ? "s" : "") + ">");
      if (v.length > MAX_ARRAY) {
        var rest = v.length - MAX_ARRAY;
        output.push("... " + rest + " more item" + (rest > 1 ? "s" : ""));
        extra = true;
      }
    } else if (v instanceof Map) {
      ctx.indent += 2;
      v.forEach(function (val, key) {
        output.push(formatValue(ctx, key, depth + 1) + " => " + formatValue(ctx, val, depth + 1));
      });
      ctx.indent -= 2;
    } else if (v instanceof Set) {
      ctx.indent += 2;
      v.forEach(function (val) {
        output.push(formatValue(ctx, val, depth + 1));
      });
      ctx.indent -= 2;
    }
    for (var k = 0; k < keys.length; k++) output.push(formatProp(ctx, v, depth, keys[k], false));
    for (var s = 0; s < symbols.length; s++) output.push(formatProp(ctx, v, depth, symbols[s], false));
    ctx.seen.pop();

    var ref = ctx.circular.get(v);
    if (ref !== undefined) {
      var refTag = "<ref *" + ref + ">";
      if (base) base = refTag + " " + base;
      else braces[0] = refTag + " " + braces[0];
    }
    var saved = ctx.extra;
    ctx.extra = extra;
    var res = reduceToSingleString(ctx, output, base, braces, isArray, depth, isArray ? v : undefined);
    ctx.extra = saved;
    return res;
  }

  function formatProp(ctx, obj, depth, key, isArrayIndex) {
    var desc = Object.getOwnPropertyDescriptor(obj, key) || { value: obj[key], enumerable: true };
    var str;
    if (desc.value !== undefined || !("get" in desc || "set" in desc)) {
      ctx.indent += 2;
      str = formatValue(ctx, desc.value, depth + 1);
      ctx.indent -= 2;
    } else if (desc.get) str = desc.set ? "[Getter/Setter]" : "[Getter]";
    else str = desc.set ? "[Setter]" : "undefined";
    if (isArrayIndex) return str;
    return keyName(key) + ": " + str;
  }

  function inspect(v) {
    return formatValue({ seen: [], circular: new Map(), indent: 0, currentDepth: 0, extra: false }, v, 0);
  }

  function format(args) {
    if (!args.length) return "";
    var first = args[0];
    var a = 1;
    var out = "";
    if (typeof first === "string" && first.indexOf("%") !== -1 && args.length > 1) {
      var last = 0;
      for (var i = 0; i < first.length - 1; i++) {
        if (first[i] !== "%") continue;
        var c = first[i + 1];
        if (c === "%") {
          out += first.slice(last, i) + "%";
          last = i + 2;
          i++;
          continue;
        }
        if (a >= args.length || "sdifjoOc".indexOf(c) === -1) continue;
        var arg = args[a];
        var rep;
        if (c === "s") rep = typeof arg === "string" ? arg : typeof arg === "bigint" ? arg + "n" : typeof arg === "object" && arg !== null ? inspect(arg) : primitive(arg, false) === null ? String(arg) : primitive(arg, false);
        else if (c === "d" || c === "i") rep = typeof arg === "bigint" ? arg + "n" : typeof arg === "symbol" ? "NaN" : String(c === "i" ? parseInt(arg) : Number(arg));
        else if (c === "f") rep = typeof arg === "symbol" ? "NaN" : String(parseFloat(arg));
        else if (c === "j") {
          try {
            rep = JSON.stringify(arg);
          } catch {
            rep = "[Circular]";
          }
        } else if (c === "c") rep = "";
        else rep = inspect(arg);
        out += first.slice(last, i) + rep;
        last = i + 2;
        i++;
        a++;
      }
      out += first.slice(last);
    } else {
      out = typeof first === "string" ? first : inspect(first);
    }
    for (; a < args.length; a++) {
      var x = args[a];
      out += " " + (typeof x === "string" ? x : inspect(x));
    }
    return out;
  }

  root.__jsInspect = { format: format, inspect: inspect };
})(typeof self !== "undefined" ? self : globalThis);
