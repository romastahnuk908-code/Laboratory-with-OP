function sumFor(...args) {
    let result = 0;

    for (let i = 0; i < args.length; i++) {
        result += args[i];
    }

    return result;
}

console.log(sumFor(1, 2, 3)); 
console.log(sumFor()); 
console.log(sumFor(-1, 1)); 
console.log(sumFor(10, -1, -1, -1)); 