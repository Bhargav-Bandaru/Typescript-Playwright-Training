abstract class Shape {
constructor(public name: string) {}
    abstract area(): number; }

    class Circle extends Shape {
    constructor(name: string, private radius: number) {
        super(name);
    }  
    
    area(): number {
        return Math.PI * this.radius * this.radius;
    }
}
 const s = new Circle("Circle", 5); // Creates an instance of the Circle class
console.log(`Area of ${s.name}: ${s.area()}`); // Outputs: Area of Circle: 78.53981633974483