// This is a simple TypeScript function that does not return any value.

// 1. simple function It logs a message to the console.
function logMessage():void {

console.log("This function does not return anything.");

}
// 2.function with return type 
function addNumbers(a: number, b: number): number {

  return a + b;

}

// 3.function with return type 

function multiplyNumbers(a: number, b: number): number {

  return a * b;
}
// 4.function with optional parameter

function greet(name: string, greeting?: string): string {

  if (greeting) {
    return `${greeting}, ${name}!`;
  } else {
    return `Hello, ${name}!`;
  }
}

// 5.function with default parameter

function greetWithDefault(name: string, greeting: string = "Hello"): string {
    return `${greeting}, ${name}!`;
}

// 6.Rest parameters allow a function to accept an
//  indefinite number of arguments as an array.
function logArguments(...args: string[]): void {
  args.forEach(arg => console.log(arg));
}

// 7. Arrow function 
//when to use Arrow functions are often used for short, concise
//  like map, filter, and reduce.Foreach 
//Asynchronous programming:

// when not to use arroe functions 
//dynamic context: Arrow functions do not have their own this context, 
// so they may not be suitable for methods that rely on the this keyword.

function sub(a: number, b: number): number {
  return a - b;
}



// single line arrow function
const square = (x: number): number => x * x;

// multi-line arrow function
const cube = (x: number): number => {
  const result = x * x * x;
  return result;
}



// calling functions 

logMessage();
console.log(addNumbers(5, 10)); // returns 15
console.log(multiplyNumbers(5, 10)); // returns 50
console.log(greet("Alice")); // returns "Hello, Alice!"
console.log(greet("Bob", "Hi")); // returns "Hi, Bob!"
console.log(greetWithDefault("Charlie")); // returns "Hello, Charlie!"
console.log(greetWithDefault("David", "Hey")); // returns "Hey, David!"
console.log(logArguments("arg1", "arg2", "arg3")); // logs each argument on a separate line
console.log(square(5)); // returns 25
console.log(cube(3)); // returns 27