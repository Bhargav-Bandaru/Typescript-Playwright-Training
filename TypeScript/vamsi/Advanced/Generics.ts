// without generics


function addNumbersv1(a: number, b: number): number {
  return a + b;
}

function concatenateStrings(a: string, b: string): string {
  return a + b;
}


// with Generics 

function add<T>(a: T, b: T): T
 {
  if (typeof a === "number" && typeof b === "number") {
    return (a + b) as T;
  } else if (typeof a === "string" && typeof b === "string") {
    return (a + b) as T;
  } else {
    throw new Error("Invalid types for addition");
  }
}

function addDetails<T extends number | string>(c: T, d: T): T {
  if (typeof c === "number" && typeof d === "number") {
    return (c + d) as T;
  }

  if (typeof c === "string" && typeof d === "string") {
    return (c + d) as T;
  }

  throw new Error("Both arguments must have the same type");
}

const result1 = addDetails<number>(5, 10); // Using generics with number
console.log(result1); // Output: 15

const result2 = addDetails<string>("Hello, ", "World!"); // Using generics with string
console.log(result2); // Output: Hello, World!


// method
//Interface with generics
interface Pair<T, U> {
  first: T;
  second: U;
}