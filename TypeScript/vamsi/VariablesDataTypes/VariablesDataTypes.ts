// what is let and const in TypeScript?
// In TypeScript, `let` and `const` are used to declare variables, similar to JavaScript. 
// The main difference is that TypeScript allows you to 
// specify the type of the variable when declaring it.

// 1. Number Type
//let age = 25;
//let score = 99.5;

let height: number = 180; // explicitly specifying the type
const pi: number = 3.14159; // constant variable with type 

console.log("Height:", height);
console.log("Pi:", pi);

// 2. String Type
let lastName: string = "Doe";
let greeting = `Hello, ${lastName}!`;
console.log("Greeting:", greeting);

// 3. boolean Type - representing true or false values
let isActive: boolean = true;
const isAdmin: boolean = false;
console.log("Is Active:", isActive);
console.log("Is Admin:", isAdmin);

// 4. BigInt Type - for large integers
let bigNumber: bigint = 1234567890123456789012345678901234567890n;
console.log("Big Number:", bigNumber);

// 5. Symbol Type - for unique identifiers
let uniqueId: symbol = Symbol("id");
console.log("Unique ID:", uniqueId.description);

let uniqueId1: symbol = Symbol("@");
console.log("Unique ID:", uniqueId1.description);

//6. Null and Undefined Types
let nullValue: null = null;
console.log("Null Value:", nullValue);

//7.variable declared but not initialized
let undefinedValue: undefined = undefined;

console.log("Undefined Value:", undefinedValue);

//8. Object Type - for complex data structures
let person: { name: string; age: number } = {
  name: "John",
  age: 30,
};
console.log("Person:", person.age);

//9 any Type - for variables that can hold any type of value
let randomValue: any = 10;
randomValue = "Hello";
randomValue = true;
console.log("Random Value:", randomValue);

//10 unknown Type - for variables that can hold any type of value but require type checking before use
let unknownValue: unknown = 10;
unknownValue = true;
unknownValue = "Hello";
console.log("Unknown Value:", unknownValue);