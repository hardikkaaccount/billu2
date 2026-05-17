globalThis.__nitro_main__ = import.meta.url;
import { N as NodeResponse, s as serve } from "./_libs/srvx.mjs";
import { a as HTTPError, d as defineHandler, t as toEventHandler, b as defineLazyEventHandler, H as H3Core } from "./_libs/h3.mjs";
import { d as decodePath, w as withLeadingSlash, a as withoutTrailingSlash, j as joinURL } from "./_libs/ufo.mjs";
import { promises } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import "node:http";
import "node:stream";
import "node:stream/promises";
import "node:https";
import "node:http2";
import "./_libs/rou3.mjs";
function lazyService(loader) {
  let promise, mod;
  return {
    fetch(req) {
      if (mod) {
        return mod.fetch(req);
      }
      if (!promise) {
        promise = loader().then((_mod) => mod = _mod.default || _mod);
      }
      return promise.then((mod2) => mod2.fetch(req));
    }
  };
}
const services = {
  ["ssr"]: lazyService(() => import("./_ssr/index.mjs").then(function(n) {
    return n.i;
  }))
};
globalThis.__nitro_vite_envs__ = services;
const errorHandler$1 = (error, event) => {
  const res = defaultHandler(error, event);
  return new NodeResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
  const unhandled = error.unhandled ?? !HTTPError.isError(error);
  const { status = 500, statusText = "" } = unhandled ? {} : error;
  if (status === 404) {
    const url = event.url || new URL(event.req.url);
    const baseURL = "/";
    if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) {
      return {
        status: 302,
        headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
      };
    }
  }
  const headers2 = new Headers(unhandled ? {} : error.headers);
  headers2.set("content-type", "application/json; charset=utf-8");
  const jsonBody = unhandled ? {
    status,
    unhandled: true
  } : typeof error.toJSON === "function" ? error.toJSON() : {
    status,
    statusText,
    message: error.message
  };
  return {
    status,
    statusText,
    headers: headers2,
    body: {
      error: true,
      ...jsonBody
    }
  };
}
const errorHandlers = [errorHandler$1];
async function errorHandler(error, event) {
  for (const handler of errorHandlers) {
    try {
      const response = await handler(error, event, { defaultHandler });
      if (response) {
        return response;
      }
    } catch (error2) {
      console.error(error2);
    }
  }
}
const headers = ((m) => function headersRouteRule(event) {
  for (const [key2, value] of Object.entries(m.options || {})) {
    event.res.headers.set(key2, value);
  }
});
const assets = {
  "/.assetsignore": {
    "type": "text/plain; charset=utf-8",
    "etag": '"18-XSz3wAtMfGDWUd9kMIgQd2pcOYA"',
    "mtime": "2026-05-17T14:00:49.423Z",
    "size": 24,
    "path": "../public/.assetsignore"
  },
  "/assets/10-z2mPqogL.jpg": {
    "type": "image/jpeg",
    "etag": '"190af-L4FU/Duy0nwIKyhVr3rvY19lkZQ"',
    "mtime": "2026-05-17T14:00:49.423Z",
    "size": 102575,
    "path": "../public/assets/10-z2mPqogL.jpg"
  },
  "/assets/11-aS8DK8Q5.jpg": {
    "type": "image/jpeg",
    "etag": '"19a7f-02n9JD1yiRDgOSDSYu5hcY38S6E"',
    "mtime": "2026-05-17T14:00:49.423Z",
    "size": 105087,
    "path": "../public/assets/11-aS8DK8Q5.jpg"
  },
  "/assets/3-BLAdZDHD.jpg": {
    "type": "image/jpeg",
    "etag": '"80ef-4fgeR4ybcVMpSnpGxGGdgE99fBQ"',
    "mtime": "2026-05-17T14:00:49.423Z",
    "size": 33007,
    "path": "../public/assets/3-BLAdZDHD.jpg"
  },
  "/assets/2-tWIcG9cA.jpeg": {
    "type": "image/jpeg",
    "etag": '"1121c-ivYyC3vZEtoU8otk67DwmBlQGO4"',
    "mtime": "2026-05-17T14:00:49.423Z",
    "size": 70172,
    "path": "../public/assets/2-tWIcG9cA.jpeg"
  },
  "/assets/1-q2-YGXNp.jpg": {
    "type": "image/jpeg",
    "etag": '"256b6-jCJ4CgtV9FSECnnnbHaGK7PJkBc"',
    "mtime": "2026-05-17T14:00:49.423Z",
    "size": 153270,
    "path": "../public/assets/1-q2-YGXNp.jpg"
  },
  "/assets/5-D5RecNR8.jpg": {
    "type": "image/jpeg",
    "etag": '"118bf-o40EEFXUQ7XT3tfLMS4NhxF52fk"',
    "mtime": "2026-05-17T14:00:49.423Z",
    "size": 71871,
    "path": "../public/assets/5-D5RecNR8.jpg"
  },
  "/assets/7-IcivyXvC.jpg": {
    "type": "image/jpeg",
    "etag": '"1c095-izGU/z2QBi7F7xMPPBlAgSiNdHY"',
    "mtime": "2026-05-17T14:00:49.423Z",
    "size": 114837,
    "path": "../public/assets/7-IcivyXvC.jpg"
  },
  "/assets/9-D0s6gR5F.jpg": {
    "type": "image/jpeg",
    "etag": '"17574-j/FKozRrVnrh6kYEX6dmXm51RZU"',
    "mtime": "2026-05-17T14:00:49.423Z",
    "size": 95604,
    "path": "../public/assets/9-D0s6gR5F.jpg"
  },
  "/assets/4-CHVpJEYW.jpg": {
    "type": "image/jpeg",
    "etag": '"35d17-0xFL41hdifgAssvXX1Vint6xixU"',
    "mtime": "2026-05-17T14:00:49.423Z",
    "size": 220439,
    "path": "../public/assets/4-CHVpJEYW.jpg"
  },
  "/assets/IMG_20250608_161239_935-B4cyBgdE.jpg": {
    "type": "image/jpeg",
    "etag": '"15854-fgQZ11trylMxE8v6e7y0yZG2pVM"',
    "mtime": "2026-05-17T14:00:49.422Z",
    "size": 88148,
    "path": "../public/assets/IMG_20250608_161239_935-B4cyBgdE.jpg"
  },
  "/assets/amazon-CsFESh4h.jpeg": {
    "type": "image/jpeg",
    "etag": '"2b235-I1KxMxiTA1XNBjDEQC3Dp3cVqIU"',
    "mtime": "2026-05-17T14:00:49.423Z",
    "size": 176693,
    "path": "../public/assets/amazon-CsFESh4h.jpeg"
  },
  "/assets/IMG_20251114_180339_855-DR86FdtU.jpg": {
    "type": "image/jpeg",
    "etag": '"7906-IxngvYqYjqWVm05qtLV50zS8FVc"',
    "mtime": "2026-05-17T14:00:49.422Z",
    "size": 30982,
    "path": "../public/assets/IMG_20251114_180339_855-DR86FdtU.jpg"
  },
  "/assets/IMG_20250608_161050_820-AR30noyG.jpg": {
    "type": "image/jpeg",
    "etag": '"7e15-fG2TH61DjbRP85zs1lYg7VDLiAw"',
    "mtime": "2026-05-17T14:00:49.417Z",
    "size": 32277,
    "path": "../public/assets/IMG_20250608_161050_820-AR30noyG.jpg"
  },
  "/assets/index-BFNsU496.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"87fb-stSQALTHaP31S0hhqvIWuZVsUjg"',
    "mtime": "2026-05-17T14:00:49.424Z",
    "size": 34811,
    "path": "../public/assets/index-BFNsU496.js"
  },
  "/assets/IMG_20260413_134208_608-CDRKT5Dr.jpg": {
    "type": "image/jpeg",
    "etag": '"1ad8c-JMGf21b74L/EFd0y7K9hZK8KBwE"',
    "mtime": "2026-05-17T14:00:49.422Z",
    "size": 109964,
    "path": "../public/assets/IMG_20260413_134208_608-CDRKT5Dr.jpg"
  },
  "/assets/IMG_20250911_230508-zX3-eSKY.jpg": {
    "type": "image/jpeg",
    "etag": '"488e8-j1brfQIGdR+PR6yKe63+Z0pJV9U"',
    "mtime": "2026-05-17T14:00:49.423Z",
    "size": 297192,
    "path": "../public/assets/IMG_20250911_230508-zX3-eSKY.jpg"
  },
  "/assets/Snapchat-1139834120-BE6raT2W.jpg": {
    "type": "image/jpeg",
    "etag": '"177cf-YlF8yoG4l2KqXjsiMxSgfCudcNQ"',
    "mtime": "2026-05-17T14:00:49.423Z",
    "size": 96207,
    "path": "../public/assets/Snapchat-1139834120-BE6raT2W.jpg"
  },
  "/assets/index-CCt3FTKD.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"553e0-RjGIkKQ5boycRNLm6ypMxAV3ims"',
    "mtime": "2026-05-17T14:00:49.423Z",
    "size": 349152,
    "path": "../public/assets/index-CCt3FTKD.js"
  },
  "/assets/Snapchat-1826922966-BpuHqSZh.jpg": {
    "type": "image/jpeg",
    "etag": '"2efef-MT5Kckj0lHhIrhDWYdT7qZACZ0w"',
    "mtime": "2026-05-17T14:00:49.423Z",
    "size": 192495,
    "path": "../public/assets/Snapchat-1826922966-BpuHqSZh.jpg"
  },
  "/assets/styles-BXRHamzM.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"1439a-S4WyLHx2QDrXfubEGi1xd10BasY"',
    "mtime": "2026-05-17T14:00:49.424Z",
    "size": 82842,
    "path": "../public/assets/styles-BXRHamzM.css"
  },
  "/assets/6-BbgvBnDo.jpg": {
    "type": "image/jpeg",
    "etag": '"99d34-HbbcDNysqAX6+mWRGxA7lHL75rI"',
    "mtime": "2026-05-17T14:00:49.424Z",
    "size": 630068,
    "path": "../public/assets/6-BbgvBnDo.jpg"
  },
  "/assets/8-BMUVPEpv.jpg": {
    "type": "image/jpeg",
    "etag": '"9e80a-P3rLHT+Ur4Yy1HURt3XKeM71GUE"',
    "mtime": "2026-05-17T14:00:49.424Z",
    "size": 649226,
    "path": "../public/assets/8-BMUVPEpv.jpg"
  },
  "/assets/Picsart_24-07-31_17-43-41-241-C_USjriw.jpg": {
    "type": "image/jpeg",
    "etag": '"f3164-laeT1olZS4JlBsfP0o7MwFhWKYY"',
    "mtime": "2026-05-17T14:00:49.424Z",
    "size": 995684,
    "path": "../public/assets/Picsart_24-07-31_17-43-41-241-C_USjriw.jpg"
  },
  "/assets/tumsehe-BdvaOARu.mp3": {
    "type": "audio/mpeg",
    "etag": '"525681-r+ADPZkwyeudtn87vMUvWcMS+Lo"',
    "mtime": "2026-05-17T14:00:49.426Z",
    "size": 5396097,
    "path": "../public/assets/tumsehe-BdvaOARu.mp3"
  }
};
function readAsset(id) {
  const serverDir = dirname(fileURLToPath(globalThis.__nitro_main__));
  return promises.readFile(resolve(serverDir, assets[id].path));
}
const publicAssetBases = {};
function isPublicAssetURL(id = "") {
  if (assets[id]) {
    return true;
  }
  for (const base in publicAssetBases) {
    if (id.startsWith(base)) {
      return true;
    }
  }
  return false;
}
function getAsset(id) {
  return assets[id];
}
const METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
const EncodingMap = {
  gzip: ".gz",
  br: ".br",
  zstd: ".zst"
};
const _02_ii6 = defineHandler((event) => {
  if (event.req.method && !METHODS.has(event.req.method)) {
    return;
  }
  let id = decodePath(withLeadingSlash(withoutTrailingSlash(event.url.pathname)));
  let asset;
  const encodingHeader = event.req.headers.get("accept-encoding") || "";
  const encodings = [...encodingHeader.split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(), ""];
  for (const encoding of encodings) {
    for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
      const _asset = getAsset(_id);
      if (_asset) {
        asset = _asset;
        id = _id;
        break;
      }
    }
  }
  if (!asset) {
    if (isPublicAssetURL(id)) {
      event.res.headers.delete("Cache-Control");
      throw new HTTPError({ status: 404 });
    }
    return;
  }
  if (encodings.length > 1) {
    event.res.headers.append("Vary", "Accept-Encoding");
  }
  const ifNotMatch = event.req.headers.get("if-none-match") === asset.etag;
  if (ifNotMatch) {
    event.res.status = 304;
    event.res.statusText = "Not Modified";
    return "";
  }
  const ifModifiedSinceH = event.req.headers.get("if-modified-since");
  const mtimeDate = new Date(asset.mtime);
  if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
    event.res.status = 304;
    event.res.statusText = "Not Modified";
    return "";
  }
  if (asset.type) {
    event.res.headers.set("Content-Type", asset.type);
  }
  if (asset.etag && !event.res.headers.has("ETag")) {
    event.res.headers.set("ETag", asset.etag);
  }
  if (asset.mtime && !event.res.headers.has("Last-Modified")) {
    event.res.headers.set("Last-Modified", mtimeDate.toUTCString());
  }
  if (asset.encoding && !event.res.headers.has("Content-Encoding")) {
    event.res.headers.set("Content-Encoding", asset.encoding);
  }
  if (asset.size > 0 && !event.res.headers.has("Content-Length")) {
    event.res.headers.set("Content-Length", asset.size.toString());
  }
  return readAsset(id);
});
const findRouteRules = /* @__PURE__ */ (() => {
  const $0 = [{ name: "headers", route: "/assets/**", handler: headers, options: { "cache-control": "public, max-age=31536000, immutable" } }];
  return (m, p) => {
    let r = [];
    if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
    let s = p.split("/"), l = s.length;
    if (l > 1) {
      if (s[1] === "assets") {
        r.unshift({ data: $0, params: { "_": s.slice(2).join("/") } });
      }
    }
    return r;
  };
})();
const _lazy_msTYQq = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
const findRoute = /* @__PURE__ */ (() => {
  const data = { route: "/**", handler: _lazy_msTYQq };
  return ((_m, p) => {
    return { data, params: { "_": p.slice(1) } };
  });
})();
const globalMiddleware = [
  toEventHandler(_02_ii6)
].filter(Boolean);
const APP_ID = "default";
function useNitroApp() {
  let instance = useNitroApp._instance;
  if (instance) {
    return instance;
  }
  instance = useNitroApp._instance = createNitroApp();
  globalThis.__nitro__ = globalThis.__nitro__ || {};
  globalThis.__nitro__[APP_ID] = instance;
  return instance;
}
function createNitroApp() {
  const hooks = void 0;
  const captureError = (error, errorCtx) => {
    if (errorCtx?.event) {
      const errors = errorCtx.event.req.context?.nitro?.errors;
      if (errors) {
        errors.push({
          error,
          context: errorCtx
        });
      }
    }
  };
  const h3App = createH3App({ onError(error, event) {
    return errorHandler(error, event);
  } });
  let appHandler = (req) => {
    req.context ||= {};
    req.context.nitro = req.context.nitro || { errors: [] };
    return h3App.fetch(req);
  };
  const app = {
    fetch: appHandler,
    h3: h3App,
    hooks,
    captureError
  };
  return app;
}
function createH3App(config) {
  const h3App = new H3Core(config);
  h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
  h3App["~middleware"].push(...globalMiddleware);
  {
    h3App["~getMiddleware"] = (event, route) => {
      const pathname = event.url.pathname;
      const method = event.req.method;
      const middleware = [];
      {
        const routeRules = getRouteRules(method, pathname);
        event.context.routeRules = routeRules?.routeRules;
        if (routeRules?.routeRuleMiddleware.length) {
          middleware.push(...routeRules.routeRuleMiddleware);
        }
      }
      middleware.push(...h3App["~middleware"]);
      if (route?.data?.middleware?.length) {
        middleware.push(...route.data.middleware);
      }
      return middleware;
    };
  }
  return h3App;
}
function getRouteRules(method, pathname) {
  const m = findRouteRules(method, pathname);
  if (!m?.length) {
    return { routeRuleMiddleware: [] };
  }
  const routeRules = {};
  for (const layer of m) {
    for (const rule of layer.data) {
      const currentRule = routeRules[rule.name];
      if (currentRule) {
        if (rule.options === false) {
          delete routeRules[rule.name];
          continue;
        }
        if (typeof currentRule.options === "object" && typeof rule.options === "object") {
          currentRule.options = {
            ...currentRule.options,
            ...rule.options
          };
        } else {
          currentRule.options = rule.options;
        }
        currentRule.route = rule.route;
        currentRule.params = {
          ...currentRule.params,
          ...layer.params
        };
      } else if (rule.options !== false) {
        routeRules[rule.name] = {
          ...rule,
          params: layer.params
        };
      }
    }
  }
  const middleware = [];
  const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
  for (const rule of orderedRules) {
    if (rule.options === false || !rule.handler) {
      continue;
    }
    middleware.push(rule.handler(rule));
  }
  return {
    routeRules,
    routeRuleMiddleware: middleware
  };
}
function _captureError(error, type) {
  console.error(`[${type}]`, error);
  useNitroApp().captureError?.(error, { tags: [type] });
}
function trapUnhandledErrors() {
  process.on("unhandledRejection", (error) => _captureError(error, "unhandledRejection"));
  process.on("uncaughtException", (error) => _captureError(error, "uncaughtException"));
}
const tracingSrvxPlugins = [];
const _parsedPort = Number.parseInt(process.env.NITRO_PORT ?? process.env.PORT ?? "");
const port = Number.isNaN(_parsedPort) ? 3e3 : _parsedPort;
const host = process.env.NITRO_HOST || process.env.HOST;
const cert = process.env.NITRO_SSL_CERT;
const key = process.env.NITRO_SSL_KEY;
const nitroApp = useNitroApp();
serve({
  port,
  hostname: host,
  tls: cert && key ? {
    cert,
    key
  } : void 0,
  fetch: nitroApp.fetch,
  plugins: [...tracingSrvxPlugins]
});
trapUnhandledErrors();
const nodeServer = {};
export {
  nodeServer as default
};
