// Data types - which defines what type to data variable is storing.
//Syntax
// Keyword (let/const) variableName: dataType(optional) = value
// There are two types of data types.
// 1. Primitive data types - which stores single value only.
// Examples - 
// 1.number
// 2. string
// 3. boolean
// 4. null
// 5. undefined
// 6.union (|) - combination of two or more data types.
// 7. any
var str1;
console.log(str1);
// Note - By default any type of variable will have a value as "undefined"
// 2. By default the datatype of variable will be "any".
// 1. number - combination of integer (98 , 99) and floating point numbers (34.5 , -5435.9658)
//let num5: number = 45;
//let num6: number = 67.89;
// Whenever we define the datatype of a variable of a explicitly is known as Type Annotation.
// Whenever JS & TS is able to identify the datatype of variable implicitly is known as Type Inference.
for (var i = 0; i < 5; i++) {
    console.log(i);
}
// 2. string  - Sequence of characters - string, text, hello
//1.Single quotes ('') - Sting literals
//2. Double quotes ("") - String literals
//3. Backticks (``) - Template literals
var singleQuotes = 'This is single quotes string';
var doubleQuotes = "This is double quotes string";
// There are 2 main purpose of defining the string by using backticks (``)
//1.Multi-line string
var multilineString = "This is multi-line\nstring example\nusing backticks.";
console.log(multilineString);
//2. For string parameterization - ${variableName} - calling variable inside the string.
var age = 20;
var message = "Your age is ".concat(age, " ");
console.log(message);
// 3. boolean - true or false
var isAdmin = false;
var isEmployee = true;
console.log(12 > 6);
//4. null -  Intentional absence of value.
var num = null;
//5.undefined -  variable without value.
var any1;
console.log(any1);
//let lp : undefined
// lp = new login();
//let undefinedVar: undefined = undefined;
//6. union (|) - combination of multiple data types.
var num1 = 10;
console.log(num1);
num1 = "Ten";
console.log(num1);
num1 = true;
console.log(num1);
//7. any - variable can store any type of value.
var num2 = 45;
num2 = "Forty Five";
num2 = false;
num2 = null;
num2 = undefined;
// 2. Non-Primitive data types - which stores multiple values.
// Examples - 
// 1.arrays
// 2.objects
// 3.functions
