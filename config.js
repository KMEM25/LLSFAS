"use strict";

// Set this to the HTTPS origin of a compatible data API for a shared deployment.
const dataOrigin = "http://127.0.0.1:8787";

function dataUrl(path) {
  return path.startsWith("/api/") ? new URL(path, dataOrigin).href : path;
}

function resolveAsset(key, value) {
  return typeof value === "string" ? dataUrl(value) : value;
}
