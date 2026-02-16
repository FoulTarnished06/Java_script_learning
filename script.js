console.log("Hello, World!");
console.warn("This is a warning message.");
console.error("Error");
const prompt = require('prompt-sync')();
const v= prompt("enter a value");

console.log(`you entered = ${v}`);
const person ={
name:'john',
greet: function() {
    console.log(`Hello, my name is ${this.name}`);
  }
}
console.log(person.name);