// interface define the object structure

export {};

interface Person1 {
  personName: string;
  age: number;
}

let person: Person1 = {
  personName: "Bhargav",
  age: 35
};

console.log(`Person Name: ${person.personName}, Age: ${person.age}`);

// interface extension

interface Person3 {

 id : number;
 name: string;

}

interface Employee extends Person3 {
  salary: number;
  department: string;
}

let emp : Employee = {
  id: 1,
  name: "John Doe",
  salary: 50000,
  department: "IT"
};

console.log(`Employee ID: ${emp.id}, Name: ${emp.name}, Salary: ${emp.salary}, Department: ${emp.department}`);
