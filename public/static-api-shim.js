/*
 * GitHub Pages 纯静态模式的数据垫片。
 * 只由 tools/inject-pages-shim.mjs 注入到 Pages 构建产物中，用来回应
 * /api/site/runtime、/api/content/stats 与 /api/content/view 三个只读接口，
 * 让页脚运行时间与浏览量在静态托管下也能正常显示，且不产生 404 请求。
 */
(function () {
  if (window.__fonscapeStaticApiInstalled) return;
  window.__fonscapeStaticApiInstalled = true;

  var launchedAt = Date.parse("2027-01-01T00:00:00+08:00");
  var nativeFetch = window.fetch.bind(window);

  function json(body) {
    return new Response(JSON.stringify(body), {
      status: 200,
      headers: { "Content-Type": "application/json; charset=utf-8" }
    });
  }

  window.fetch = function (input, init) {
    var url;
    try {
      url = new URL(typeof input === "string" ? input : input.url, window.location.href);
    } catch {
      return nativeFetch(input, init);
    }

    if (url.origin === window.location.origin) {
      var pathname = url.pathname.replace(/\/+$/, "") || "/";
      if (pathname === "/api/site/runtime") {
        return Promise.resolve(json({ launchedAt: launchedAt }));
      }
      if (pathname === "/api/content/stats") {
        return Promise.resolve(json({ stats: { post: {}, poem: {}, music: {} } }));
      }
      if (pathname === "/api/content/view") {
        return Promise.resolve(json({ views: 0 }));
      }
    }

    return nativeFetch(input, init);
  };
})();
