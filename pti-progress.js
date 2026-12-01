const studyPrefix = 'cdl-pti-study-v2/';
const legacyPrefix = 'cdl-pti-practiced-v1/';
const positionKey = studyPrefix + 'position';
const statuses = new Set(['new', 'again', 'known']);
const statusKey = id => studyPrefix + 'status/' + id;

export function createProgress(sections, storage) {
  const items = new Map(sections.flatMap(section => section.items.map(item => [item.id, item])));
  const firstId = items.keys().next().value;
  const memory = new Map();
  const unsaved = new Set();
  const unreadable = new Set();

  function read(key) {
    // A failed write still takes effect for this tab. Other keys stay live across tabs.
    if (storage && !unsaved.has(key)) {
      try {
        memory.set(key, storage.getItem(key));
        unreadable.delete(key);
      } catch {
        unreadable.add(key);
      }
    }
    return memory.get(key) ?? null;
  }

  function write(key, value) {
    memory.set(key, value);
    if (!storage) return;
    try {
      if (value === null) storage.removeItem(key);
      else storage.setItem(key, value);
      unsaved.delete(key);
      unreadable.delete(key);
    } catch {
      unsaved.add(key);
    }
  }

  return {
    get(id) {
      const item = items.get(id);
      if (!item) return 'new';
      const current = read(statusKey(id));
      if (statuses.has(current)) return current;
      const legacy = read(legacyPrefix + id);
      if (legacy === 'true') return 'known';
      if (legacy !== 'false' && item.priorId && read(legacyPrefix + item.priorId) === 'true') return 'known';
      return 'new';
    },
    set(id, status) {
      if (items.has(id) && statuses.has(status)) write(statusKey(id), status);
    },
    getPosition() {
      const id = read(positionKey);
      return items.has(id) ? id : firstId;
    },
    setPosition(id) {
      if (items.has(id)) write(positionKey, id);
    },
    reset() {
      const legacyIds = new Set();
      for (const item of items.values()) {
        legacyIds.add(item.id);
        if (item.priorId) legacyIds.add(item.priorId);
      }
      // Remove source records before removing the new statuses that override them.
      for (const id of legacyIds) write(legacyPrefix + id, null);
      for (const id of items.keys()) write(statusKey(id), null);
      write(positionKey, null);
    },
    get saveFailed() {
      return !storage || unsaved.size > 0 || unreadable.size > 0;
    },
  };
}
