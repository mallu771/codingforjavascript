//Implement a Pub/Sub Event Emitter
//Implement a Publish/Subscribe system where multiple subscribers listen to an event and receive data when that event is published.

class EventEmitter {
  constructor() {
    this.events = {};
  }

  subscribe(eventName, callback) {
    if (!this.events[eventName]) {
      this.events[eventName] = new Set();
    }

    this.events[eventName].add(callback);

    // Return unsubscribe function
    return () => {
      this.events[eventName].delete(callback);

      if (this.events[eventName].size === 0) {
        delete this.events[eventName];
      }
    };
  }

  publish(eventName, data) {
    const callbacks = this.events[eventName];

    if (!callbacks) return;

    for (const callback of [...callbacks]) {
      callback(data);
    }
  }
}

const event = new EventEmitter();

function userHandler(data) {
  console.log("User event:", data);
}

const unsubscribe = event.subscribe("userCreated", userHandler);

event.publish("userCreated", {
  id: 1,
  name: "Rahul"
});

unsubscribe();

event.publish("userCreated", {
  id: 2,
  name: "Amit"
});
/* Real-world applications:
- Notification systems.
- React event-driven applications.
- Node.js event handling.
- Microservices messaging patterns. */

//Implement a custom event listener system
//Problem: Create your own event system with addEventListener, 
// removeEventListener, and dispatchEvent functionality.
class CustomEventSystem {
  constructor() {
    this.listeners = new Map();
  }

  addEventListener(eventName, callback) {
    if (!this.listeners.has(eventName)) {
      this.listeners.set(eventName, new Set());
    }

    this.listeners.get(eventName).add(callback);
  }

  removeEventListener(eventName, callback) {
    const callbacks = this.listeners.get(eventName);

    if (!callbacks) return;

    callbacks.delete(callback);

    if (callbacks.size === 0) {
      this.listeners.delete(eventName);
    }
  }

  dispatchEvent(eventName, data) {
    const callbacks = this.listeners.get(eventName);

    if (!callbacks) return;

    for (const callback of [...callbacks]) {
      callback(data);
    }
  }
}

const event1 = new CustomEventSystem();

function handleLogin(data) {
  console.log("Login successful:", data);
}

event1.addEventListener("login", handleLogin);

event1.dispatchEvent("login", {
  username: "Rahul"
});

event1.removeEventListener("login", handleLogin);

event1.dispatchEvent("login", {
  username: "Amit"
});