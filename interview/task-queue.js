//Execute multiple asynchronous tasks while allowing only a fixed number of tasks to run simultaneously.

async function runWithConcurrency(tasks, limit) {
  if (!Number.isInteger(limit) || limit <= 0) {
    throw new Error("Limit must be a positive integer");
  }

  const results = new Array(tasks.length);
  let nextIndex = 0;

  async function worker() {
    while (nextIndex < tasks.length) {
      const currentIndex = nextIndex++;

      results[currentIndex] = await tasks[currentIndex]();
    }
  }

  const workers = Array.from(
    { length: Math.min(limit, tasks.length) },
    () => worker()
  );

  await Promise.all(workers);

  return results;
}

const tasks = [
  () => Promise.resolve("Task 1"),
  () => Promise.resolve("Task 2"),
  () => Promise.resolve("Task 3"),
  () => Promise.resolve("Task 4"),
  () => Promise.resolve("Task 5")
];

runWithConcurrency(tasks, 2)
  .then(console.log)
  .catch(console.error);