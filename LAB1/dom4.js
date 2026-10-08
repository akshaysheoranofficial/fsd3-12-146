<<<<<<< HEAD
import {EventEmitter} from "events";
=======
import { EventEmitter } from "events";
>>>>>>> 9d7d59f0d251f28eb1204b877413a21009d560e1

const form = new EventEmitter();

form.on("submit", (uname, password) => {
<<<<<<< HEAD
    console.log("Form Submitted");
    console.log(`username: ${uname}`);
    console.log(`password: ${password}`);
});

form.emit("submit", "Ajyendra", "191919 😂😂")
=======
  console.log("form submitted");
  console.log(`user name: ${uname}`);
  console.log(`user password: ${password}`);
});

form.emit("submit", "abc@abc.com", "11223322");
>>>>>>> 9d7d59f0d251f28eb1204b877413a21009d560e1
