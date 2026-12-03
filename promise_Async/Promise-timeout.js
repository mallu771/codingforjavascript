function fetchWithTimeout(url, timeout) {
  const controller = new AbortController();

  const timer = setTimeout(() => {
    controller.abort();
  }, timeout);

  return fetch(url, {
    signal: controller.signal
  }).finally(() => {
    clearTimeout(timer);
  });
}

fetchWithTimeout("/api/employees", 5000)
  .then(response => response.json())
  .then(console.log)
  .catch(error => console.log("Request failed:", error.message));