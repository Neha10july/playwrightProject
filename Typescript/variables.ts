// variable - storage / conatiner - which stores either a single value or multiple values

// There are 3 ways to declare a variable.

// var - In morden JS & TS  -> we do not use var  - > version 5 (ES6)
// 2015 - ES 6  -ECMA SCRIPT  6

// let - If the value of variable can change at any point of time.

//const - To declear a constant variable - final

// ++ --

// Scope of variable:
// 1 . Local Scope variable - when you declare a variable inside {....} Example - Inside the India.
// 2. Global Scope variable - when you declare a variable outside of the India. Example - Outside the India.


// What is the difference between var , let , const

// If you have the same variable 

let name1 = "TS";

{
    console.log("Line No. 24",name1);
    let age = 30
    console.log("Line No. 26",age);
}
console.log("Line No. 28", name1);
//console.log(age); 

let language = "Typescript"; // Global

{
    //console.log("Line No. 35", language); //Local variable will be given a preference
    let language = "JavaScript"; // Local
    console.log("Line No. 37", language); // JS
}

//var - This was only the keyword to declare a variable before 2015.
// 1. Scope - Global scoped or functional scoped.
// 2. Whenever you declare a variable using a var keyword you can be redeclared and re-initialized as well.
// 3. Hoisting - We can access the variable before its declaration as well but if .
// 4. It is not mandatory to initialize the value of  variable at the declaration.

//Can redeclare: ✅ Yes

//Can reassign:

//console.log(num);
// Re-declaration
var num = 10; // Initialization
var num = 20; 
var num = 200;
var num = 2025652;
console.log(num);
    
function add(){
    var num1 = 10; //Local scoped variable
    console.log(num1); 
}

var num2 = 100; 
num2 = 300; // Re-initialization

var flag = true;
if(2>1){
    var flag = false
}
console.log(flag); // false

//Can redeclare: ❌ No (in same scope)

//Can reassign: ✅ Yes
// let
// 1. Scope - Global scope or Block-level scope.{....}
// 2.Whenever we declare a variable using let keyword it can be re-initialized but cannot be re-declared.
// 3. Hoisting - We can access the variable before its declaration as well but it will take the value as undefined.  .
// 4. It is not mandatory to initialize the value of  variable at the declaration.

//Can redeclare: ❌ No (in same scope)
//Can reassign: ✅ Yes

//console.log(num4); // Error
let num4 = 100
num4 = 90*2; // Re-initialization

//let num4 = 500; - This is not possible
//let num4 = 600; // Error


//const
// 1. Scope global scope or Block-level scope.{....}
// 2. Whenever we declare a variable using const keyword it cannot be re-initialized or re-declared.
// 3. Hoisting : We cannot access the variable before its declaration as well but it will take the value as undefined.  
// 4. It is mandatory to initialize the value of  variable at the declaration
//Can redeclare: ❌ No
//Can reassign: ❌ No