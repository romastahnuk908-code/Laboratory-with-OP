function unique(array) {
  const result = [];
  for (const item of array) {
    if (!result.includes(item)) {
      result.push(item);
    }
  }
  return result;
}
console.log(unique([1, 2, 3, 2, 1])); 
console.log(unique(['a', 'b', 'a', 'c']));