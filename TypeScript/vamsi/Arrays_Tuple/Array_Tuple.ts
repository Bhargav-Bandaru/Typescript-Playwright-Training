// sum of numbers in an Array

let nums : number[] = [1, 2, 3, 4, 5];

nums.push(6
);
nums.push(7);
nums.pop();




let sum: number = 0;
for (let n of nums) {
    sum += n;
// sum = sum+n;
}
console.log("Sum of numbers in an Array: " + sum);


// find the even numners in an Array

let actualNumbers : number[] = [1, 2, 3, 4, 5]; 

let evenNumbers : number[] = actualNumbers.filter((num) => num % 2 === 0);
console.log("Even numbers in an Array: " + evenNumbers);


// tuples  

let students: [number, string] = [1, "John Doe"];
console.log("Student: " + students[0] + ", " + students[1])