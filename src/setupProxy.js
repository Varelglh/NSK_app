const { createProxyMiddleware } = require("http-proxy-middleware");

module.exports = function (app) {
  app.use(
    "/account/api",
    createProxyMiddleware({
      target: "http://dev-nsk.rastek.id",
      changeOrigin: true,
      secure: false,
    })
  );

app.use(
    "/api",
    createProxyMiddleware({
      target: "http://dev-nsk.rastek.id",
      changeOrigin: true,
      secure: false,
    })
  );
};