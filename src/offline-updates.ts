type WorkerContainer = Pick<ServiceWorkerContainer, 'controller' | 'addEventListener'>;

// An installed release can take control immediately without resetting a session.
// Refresh the UI only when the participant is at scenario selection.
export function watchOfflineUpdates(workers: WorkerContainer, reload: () => void) {
  let controlled = Boolean(workers.controller);
  let pending = false;
  let selection = false;
  function refreshIfReady() {
    if (pending && selection) {
      pending = false;
      reload();
    }
  }
  workers.addEventListener('controllerchange', () => {
    if (controlled) {
      pending = true;
      refreshIfReady();
    } else {
      // First installation has no older app to replace.
      controlled = true;
    }
  });
  return (screen: string) => {
    selection = screen === 'selection';
    refreshIfReady();
  };
}
