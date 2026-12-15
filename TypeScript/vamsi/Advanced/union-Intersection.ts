// when ever a variable can be  holding of multiple types, 
// we can use union types to define the variable type
// union types are defined using the pipe (|) symbol between the types


let value: string | number = "Hello";
console.log(value);

value = 42;
console.log(value);


// type script narows down the type of a variable within a conditional block,
// based on the type of the value being assigned to it.

type SuccessResponse = {
  status: "success";
  data: {id: number; name: string};
};

type ErrorResponse = {
  status: "error";
  message: string;
};

type ApiResponse = SuccessResponse | ErrorResponse;''

//intersection types are used to combine multiple types into one.

type PersonNames = {
  name: string;
  age: number;
};

type EmployeeDetails = {
  salary: number;
  department: string;
};

type Employee = PersonNames & EmployeeDetails;


type User1 = {id: number;name: string;};
type WithRoles = {roles: string[]; isActive: boolean;};
type userdetails = User1 & WithRoles;

const Userdetails: userdetails = {
  id: 1,
  name: "John Doe",
  roles: ["admin", "editor"],
  isActive: true
};
