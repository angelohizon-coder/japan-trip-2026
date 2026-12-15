(() => {
  const controls = document.querySelector('#offline-controls');
  if (!controls) return;
  controls.tabIndex = -1;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'offline-button';
  button.textContent = 'Save for offline';
  button.disabled = true;
  button.setAttribute('aria-describedby', 'offline-status');

  const status = document.createElement('p');
  status.id = 'offline-status';
  status.className = 'offline-status';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-atomic', 'true');
  controls.append(button, status);

  const menuLink = document.createElement('a');
  menuLink.href = '#offline-controls';
  menuLink.textContent = 'Offline itinerary';
  document.querySelector('#menu-resources')?.append(menuLink);

  if (!window.isSecureContext || location.protocol === 'file:' || !navigator.serviceWorker) {
    status.textContent = 'Open the site over HTTPS or on localhost to save it for offline use.';
    return;
  }

  const scope = new URL('./', window.location.href);
  const workerURL = new URL('offline-worker.js', scope);

  function showSaved() {
    button.disabled = true;
    button.textContent = 'Saved for offline';
    status.textContent = 'All dates and photos are saved in this browser. Maps and booking links need internet.';
  }

  function askWorker(worker, action, timeout) {
    return new Promise((resolve, reject) => {
      const { port1, port2 } = new MessageChannel();
      const timer = window.setTimeout(() => {
        port1.close();
        reject(new Error('The offline worker did not respond.'));
      }, timeout);
      port1.onmessage = event => {
        window.clearTimeout(timer);
        port1.close();
        resolve(event.data?.saved === true);
      };
      worker.postMessage({ action }, [port2]);
    });
  }

  function waitForActivation(worker) {
    return new Promise((resolve, reject) => {
      if (!worker) {
        reject(new Error('The offline worker was unavailable.'));
        return;
      }

      function finish(result) {
        window.clearTimeout(timer);
        worker.removeEventListener('statechange', checkState);
        if (result) resolve(worker);
        else reject(new Error('The offline worker could not start.'));
      }

      function checkState() {
        if (worker.state === 'activated') finish(true);
        else if (worker.state === 'redundant') finish(false);
      }

      const timer = window.setTimeout(() => finish(false), 120000);
      worker.addEventListener('statechange', checkState);
      checkState();
    });
  }

  async function checkSaved() {
    try {
      const registration = await navigator.serviceWorker.getRegistration(scope);
      if (registration?.scope === scope.href && registration.active &&
          await askWorker(registration.active, 'offline-status', 10000)) {
        showSaved();
        return;
      }
    } catch {
      // The save action can retry after a failed status check.
    }
    button.disabled = false;
    status.textContent = 'Save all 13 dates and photos to this browser before you go offline.';
  }

  button.addEventListener('click', async () => {
    button.disabled = true;
    button.textContent = 'Saving…';
    status.textContent = 'Downloading the itinerary and photos.';
    try {
      const registration = await navigator.serviceWorker.register(workerURL, {
        scope: scope.href,
        updateViaCache: 'none'
      });
      const worker = await waitForActivation(registration.installing || registration.waiting || registration.active);
      if (!await askWorker(worker, 'offline-save', 120000)) throw new Error('The offline save failed.');
      showSaved();
    } catch {
      button.disabled = false;
      button.textContent = 'Save for offline';
      status.textContent = 'Could not save the itinerary. Check your connection and try again.';
    }
  });

  checkSaved();
})();
