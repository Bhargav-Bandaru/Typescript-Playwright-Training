
class constructorDemo {
  public displayPersonInfo(personName: string, age: number): void {
    console.log(`Person Name: ${personName}, Age: ${age}`);
  }
  constructor(personName: string, age: number) {
     console.log(`Person Name: ${personName}, Age: ${age}`);

  }

}
const constructorDemo1 = new constructorDemo("vamsiconstr", 44);
//  static methods are called on the class itself, rather than on instances of the class.

