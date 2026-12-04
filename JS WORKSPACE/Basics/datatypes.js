"use strict"; //Treat all code as new as newer version
// alert("hello");we are using nodejs , not browser.
console.log(3+3);
console.log("Ram")
let rol = 9;
let name = "Ram";
let isLogged = true;
let state = null;
/*
number 
bigint
string
boolean
null
undefined
symbol = unique


object

*/

// console.log(typeof isLogged);
// console.log(typeof "Ram")
// console.log(typeof null); //object
// console.log(typeof undefined); //undefined
const id = Symbol('123');
const anotherId = Symbol('123')
console.log(id);
console.log(anotherId)
console.log(id == anotherId)

const myArr = ["Ram", "Shaym", "Gopal"]

let myFunc = function(){
    console.log("Hello world!");
}

let myObject = {
    "name" : "Ram",
    "Roll" : 12,
    "Age" : 45
}
