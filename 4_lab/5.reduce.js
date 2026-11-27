function sumReduce(...args) {
    return args.reduce((result, number) => result + number, 0);
}

console.log(sumReduce(1, 2, 3)); 
console.log(sumReduce()); 
console.log(sumReduce(-1, 1)); 
console.log(sumReduce(10, -1, -1, -1)); 