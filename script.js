import {a, arr} from "./app.js"; // import a & arr "named export"
import user from "./app.js"; // import a "default export"

console.log(a);
console.log(arr);
console.log(user);


var h1 = document.createElement("h1");
h1.innerHTML = "Hello from JS";
// console.log(h1)
document.body.appendChild(h1);



