function difference(array1, array2) {
  return array1.filter((item) => !array2.includes(item));
}
const result1 = difference([1, 2, 3, 4], [2, 4]);
console.log(result1); 
const result2 = difference(['Kiev', 'London', 'New York'], ['Kiev', 'New York']);
console.log(result2); 