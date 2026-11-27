const contract = (fn, ...types) => (...args) => {
  const expectedReturnType = types[types.length - 1];
  const argTypes = types.slice(0, -1);

  if (args.length !== argTypes.length) {
    throw new TypeError(`Expected ${argTypes.length} arguments, got ${args.length}`);
  }

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    const expectedType = argTypes[i].name.toLowerCase();
    if (typeof arg !== expectedType) {
      throw new TypeError(`Argument ${i + 1} expected to be ${expectedType}`);
    }
  }

  const result = fn(...args);
  const expectedResultType = expectedReturnType.name.toLowerCase();
  if (typeof result !== expectedResultType) {
    throw new TypeError(`Result expected to be ${expectedResultType}`);
  }

  return result;
};

const add = (a, b) => a + b;
const addNumbers = contract(add, Number, Number, Number);
const res1 = addNumbers(2, 3);
console.dir(res1); 

const concat = (s1, s2) => s1 + s2;
const concatStrings = contract(concat, String, String, String);
const res2 = concatStrings('Hello ', 'world!');
console.dir(res2); 
