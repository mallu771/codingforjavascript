//Promise methods
/* Method	                 Behavior	                                   Real-world example
Promise.all()	All must fulfill; rejects if one rejects	Load dashboard data
Promise.allSettled()	Waits for every Promise to settle	Load independent widgets
Promise.race()	First settled Promise wins	Request timeout
Promise.any()	First fulfilled Promise wins	Try multiple servers */
async function loadDashboard() {
  try {
    const [users, products, orders] = await Promise.all([
      fetch("/api/users").then(r => r.json()),
      fetch("/api/products").then(r => r.json()),
      fetch("/api/orders").then(r => r.json())
    ]);

    console.log({ users, products, orders });
  } catch (error) {
    console.error("Dashboard failed", error);
  }
}
//Difference between Promise.all and Promise.allSettled
const tasks = [
  Promise.resolve("Users loaded"),
  Promise.reject(new Error("Products failed")),
  Promise.resolve("Orders loaded")
];

Promise.allSettled(tasks).then(results => {
  console.log(results);
});

//The results include each task's status and value or rejection reason.

//Important interview point: Promise.all() rejects as soon as one input rejects, 
// but it does not automatically cancel the other operations.