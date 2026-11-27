const inc = (x) => x + 1;
const twice = (x) => x * 2;
const composeSafe = (...fns) => {
  for (const fn of fns) {
    if (typeof fn !== 'function') {
      throw new TypeError('All arguments must be functions');
    }
  }

  const handlers = [];

  const composed = (x) => {
    let result = x;
    try {
      for (let i = fns.length - 1; i >= 0; i--) {
        result = fns[i](result);
      }
      return result;
    } catch (error) {
      for (const handler of handlers) {
        handler(error);
      }
      return undefined;
    }
  };

  composed.on = (event, handler) => {
    if (event === 'error' && typeof handler === 'function') {
      handlers.push(handler);
    }
  };

  return composed;
};

const riskyFn = (x) => {
  if (x > 10) throw new Error('Value is too large');
  return x + 1;
};

const f = composeSafe(twice, riskyFn, inc);

f.on('error', (e) => {
  console.error('Перехвачена ошибка:', e.message);
});

console.log(f(5)); 
console.log(f(10)); 
