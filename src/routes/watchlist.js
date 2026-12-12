export function createWatchlistRoutes(service) {
  return function route(method, path, body) {
    if (method === 'GET' && path === '/watchlist') {
      return { status: 200, body: { items: service.list() } };
    }
    if (method === 'POST' && path === '/watchlist') {
      if (!body || typeof body.symbol !== 'string' || !/^[A-Z]{1,5}$/.test(body.symbol)) {
        return { status: 400, body: { error: 'INVALID_SYMBOL' } };
      }
      const result = service.add(body.symbol);
      if (result.kind === 'already_exists') {
        return { status: 409, body: { error: 'ALREADY_EXISTS' } };
      }
      return { status: 201, body: { item: result.item } };
    }
    const match = path.match(/^\/watchlist\/([^/]+)$/);
    if (method === 'DELETE' && match) {
      const result = service.remove(match[1]);
      if (result.kind === 'not_found') {
        return { status: 404, body: { error: 'ITEM_NOT_FOUND' } };
      }
      return { status: 204 };
    }
    return { status: 404, body: { error: 'NOT_FOUND' } };
  };
}
