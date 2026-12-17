"use strict";

// Use a public HTTPS asset origin here. Never include R2 credentials.
const assetOrigin = "https://pub-aac5b28ba9d047339c52b1434f548979.r2.dev";
const staticLibrary = Boolean(assetOrigin);
const dataOrigin = staticLibrary ? new URL(assetOrigin).origin : "http://127.0.0.1:8787";

function dataUrl(path) {
  if (!path.startsWith("/api/")) return path;
  const url = new URL(path, dataOrigin);
  if (staticLibrary) {
    if (/^\/api\/(catalog|song\/\d+)$/.test(url.pathname)) url.pathname += ".json";
    if (url.pathname.startsWith("/api/cover/")) url.pathname += ".jpg";
    if (url.pathname.startsWith("/api/icon/")) url.pathname += ".png";
  }
  return url.href;
}

function resolveAsset(key, value) {
  return typeof value === "string" ? dataUrl(value) : value;
}
