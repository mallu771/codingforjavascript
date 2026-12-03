function myPromiseRace(promises) {
  return new Promise((resolve, reject) => {
    for (const promise of promises) {
      Promise.resolve(promise).then(resolve, reject);
    }
  });
}

myPromiseRace([
  new Promise(resolve => setTimeout(() => resolve("Server 1"), 2000)),
  new Promise(resolve => setTimeout(() => resolve("Server 2"), 1000))
]).then(console.log);