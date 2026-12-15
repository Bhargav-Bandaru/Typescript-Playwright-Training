class MathUtils {
    
static PI:number = 3.14159;

static calculateCircleArea(radius: number): number {
    return MathUtils.PI * radius * radius;
  }

}

console.log("Area of circle with radius 5: " + MathUtils.calculateCircleArea(5));