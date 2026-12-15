class Person {
  public displayPersonInfo(personName: string, age: number): void {
    console.log(`Person Name: ${personName}, Age: ${age}`);
  }

}

const person1 = new Person();
person1.displayPersonInfo("vamsi", 43);