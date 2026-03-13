const { createProxyMiddleware } = require('http-proxy-middleware');

const proxies = new Map();

function proxyMiddleware(req, res) {
  const { targetUrl } = req.registeredRoute;

  if (!proxies.has(targetUrl)) {
    proxies.set(
      targetUrl,
      createProxyMiddleware({ target: targetUrl, changeOrigin: true })
    );
  }

  proxies.get(targetUrl)(req, res);
}

module.exports = { proxyMiddleware };
