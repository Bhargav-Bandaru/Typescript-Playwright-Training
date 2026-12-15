//map(fn) Transforms every element, returns new array (same length)
//filter(fn) Keeps elements matching the predicate//
//reduce(fn, init) Folds the array into a single accumulated value
//find(fn) Returns the first matching element or undefined
//findIndex(fn) Returns the index of the first match or -1
//some(fn) True if at least one element matches
//every(fn) True if all elements match
//includes(v) True if the array contains value v
//forEach(fn) Runs fn for every element, returns undefined
//sort(fn) Sorts in place; fn(a,b) controls order
//slice(a,b) Returns a shallow copy of a portion (non-mutating)
//splice(i,n) Removes/inserts elements in place (mutating)
//flat(depth) Flattens nested arrays to the given depth
//join(sep) Joins elements into a string


// write a function with covers all above uses 
// provide loggers for below each method to show the output of each method
function demonstrateArrayMethods() {
    const arr = [1, 2, 3, 4, 5];

    // map
    const mapped = arr.map(x => x * 2);
    console.log('Mapped:', mapped);

    // filter
    const filtered = arr.filter(x => x > 2);
    console.log('Filtered:', filtered);

    // reduce
    const reduced = arr.reduce((acc, x) => acc + x, 0);
    console.log('Reduced:', reduced);

    // find
    const found = arr.find(x => x === 3);
    console.log('Found:', found);

    // findIndex
    const foundIndex = arr.findIndex(x => x === 3);
    console.log('Found Index:', foundIndex);

    // some
    const hasEven = arr.some(x => x % 2 === 0);
    console.log('Has Even:', hasEven);

    // every
    const allPositive = arr.every(x => x > 0);
    console.log('All Positive:', allPositive);

    // includes
    const hasThree = arr.includes(3);
    console.log('Includes 3:', hasThree);

    // forEach
    arr.forEach(x => console.log(x));
    console.log('ForEach:',arr.forEach(x => console.log(x)));

    // sort
    const sorted = [...arr].sort((a, b) => a - b);
    console.log('Sorted:', sorted);

    // slice
    const sliced = arr.slice(1, 4);
    console.log('Sliced:', sliced);

    // splice
    const spliced = [...arr];
    spliced.splice(1, 2, 10, 20);
    console.log('Spliced:', spliced);

    // flat
    const nested = [[1, 2], [3, 4], [5, 6]];
    const flattened = nested.flat();
    console.log('Flattened:', flattened);

    // join
    const joined = arr.join(', ');
    console.log('Joined:', joined);

}

// call above methods function or do implementation with params value
demonstrateArrayMethods();