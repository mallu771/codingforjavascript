Array.prototype.myReduce = function (callback, initialValue) {
  const hasInitialValue = arguments.length > 1;

  let accumulator = initialValue;
  let startIndex = 0;

  if (!hasInitialValue) {
    while (startIndex < this.length && !(startIndex in this)) {
      startIndex++;
    }

    if (startIndex >= this.length) {
      throw new TypeError("Reduce of empty array with no initial value");
    }

    accumulator = this[startIndex++];
  }

  for (let i = startIndex; i < this.length; i++) {
    if (i in this) {
      accumulator = callback(accumulator, this[i], i, this);
    }
  }

  return accumulator;
};

const numbers = [10, 20, 30];

const total = numbers.myReduce(
  (sum, num) => sum + num,
  0
);

console.log(total); // 60

/* Method	Callback arguments
map()	value, index, array
filter()	value, index, array
reduce()	accumulator, value, index, array */