//object Creation using object literal

let employee = {
  id: 1,
  name: "John Doe",
  salary: 50000,
  department: "IT"
};

console.log(`Employee ID: ${employee.id}, Name: ${employee.name}, Salary: ${employee.salary}, Department: ${employee.department}`);


let person: { name: string; age: number } = {
  name: "Bhargav",
  age: 35
};

console.log(`Person Name: ${person.name}, Age: ${person.age}`);

// suggest me program to create 
// using type alias
type User = {
  name: string;
  age: number;
};

let user: User = {
  name: "Bhargav",
  age: 35
};

console.log(`User Name: ${user.name}, Age: ${user.age}`);