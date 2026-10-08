<<<<<<< HEAD
import {EventEmitter} from "events";

class DomClass extends EventEmitter {
    addEventListener(eventName, callback) {
        this.on(eventName, callback);
    }
    removeEventListener(eventName, callback) {
        this.off(eventName, callback);
    }

    dispatchEvent(eventName, eventData = {}) {
        const event = {
            type: eventName,
            timespan: new Date(),
            ...eventData,
        };
        this.emit(eventName, event);
    }
}

const button = new DomClass();
const handleClick = (event) => {
    console.log(`Button clicked at type: ${event.type} at ${event.timespan}`);
}

button.addEventListener("click", handleClick);
button.dispatchEvent("click", {
    target: "submitBtn",
=======
import { EventEmitter } from "events";

class DomClass extends EventEmitter {
  addEventListener(eventName, callback) {
    this.on(eventName, callback);
  }
  removeEventListener(eventName, callback) {
    this.off(eventName, callback);
  }

  dispatchEvent(eventName, eventData = {}) {
    const event = {
      type: eventName,
      timespam: new Date(),
      ...eventData,
    };
    this.emit(eventName, event);
  }
}

const button = new DomClass();

const handleClick = (event) => {
  console.log(`Button clicked type: ${event.type} at ${event.timespam}`);
};

button.addEventListener("click", handleClick);
button.dispatchEvent("click", {
  target: "submitBtn",
>>>>>>> 9d7d59f0d251f28eb1204b877413a21009d560e1
});

button.removeEventListener("click", handleClick);
button.dispatchEvent("click", {
<<<<<<< HEAD
    target: "resetBtn",
});
=======
  target: "resetBtn",
});
>>>>>>> 9d7d59f0d251f28eb1204b877413a21009d560e1
