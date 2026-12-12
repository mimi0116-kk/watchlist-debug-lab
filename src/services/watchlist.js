export function createWatchlistService(store) {
  return {
    list() {
      return store.items.map(item => ({ ...item }));
    },
    add(symbol) {
      if (store.items.some(item => item.symbol === symbol)) {
        return { kind: 'already_exists' };
      }
      const item = { id: String(store.nextId++), symbol, status: 'watching' };
      store.items.push(item);
      return { kind: 'created', item: { ...item } };
    },
    remove(id) {
      const index = store.items.findIndex(item => item.id === id);
      if (index < 0) return { kind: 'not_found' };
      store.items.splice(index, 1);
      return { kind: 'deleted' };
    },
  };
}
