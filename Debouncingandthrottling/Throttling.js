/* Throttling limits how often a function executes during a continuous stream of events.
Real-world examples:
- Scroll events.
- Window resize.
- Mouse movement.
- Tracking user interactions.
 */
function throttle(callback, delay) {
  let lastCall = 0;

  return function (...args) {
    const now = Date.now();

    if (now - lastCall >= delay) {
      lastCall = now;
      callback.apply(this, args);
    }
  };
}

const handleScroll = throttle(() => {
  console.log("Scroll event processed");
}, 1000);
window.addEventListener("scroll", handleScroll);



/* Debounce vs throttle
Debounce	                  Throttle
Waits until calls stop	      Limits calls to a frequency
Executes after inactivity   	Executes at most once per interval in this implementation
Search input	                 Scroll events
Form validation	                 Mouse movement */