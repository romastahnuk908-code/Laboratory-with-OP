function sumForOf(...args) {
    let result = 0;

    for (const number of args) {
        result += number;
    }

    return result;
}

console.log(sumForOf(1, 2, 3)); 
console.log(sumForOf()); 
console.log(sumForOf(-1, 1)); 
console.log(sumForOf(10, -1, -1, -1)); 