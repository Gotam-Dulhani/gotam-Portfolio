// Tiny pub/sub so components can defer work until intro milestones.

let done = false;
const doneListeners = new Set();

let merged = false;
const mergedListeners = new Set();

export function markIntroDone() {
  if (done) return;
  done = true;
  doneListeners.forEach((cb) => cb());
  doneListeners.clear();
}

export function onIntroDone(cb) {
  if (done) {
    cb();
    return () => {};
  }
  doneListeners.add(cb);
  return () => doneListeners.delete(cb);
}

export function markIntroMerged() {
  if (merged) return;
  merged = true;
  markIntroDone();
  mergedListeners.forEach((cb) => cb());
  mergedListeners.clear();
}

export function onIntroMerged(cb) {
  if (merged) {
    cb();
    return () => {};
  }
  mergedListeners.add(cb);
  return () => mergedListeners.delete(cb);
}
