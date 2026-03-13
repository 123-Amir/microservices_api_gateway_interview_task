const routes = [];

function register(configs) {
  routes.push(...configs);
}

function findRoute(method, path) {
  return routes.find(
    (r) => r.method.toUpperCase() === method.toUpperCase() && matchPath(r.path, path)
  );
}

function matchPath(pattern, actual) {
  const a = pattern.split('/');
  const b = actual.split('/');
  if (a.length !== b.length) return false;
  return a.every((seg, i) => seg.startsWith(':') || seg === b[i]);
}

module.exports = { routes, register, findRoute };
