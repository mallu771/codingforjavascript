//Custom map()

Array.prototype.myMap = function (callback, thisArg) {
  const result = [];

  for (let i = 0; i < this.length; i++) {
    if (i in this) {
      result[i] = callback.call(
        thisArg,
        this[i],
        i,
        this
      );
    }
  }

  return result;
};

const numbers = [1, 2, 3];

console.log(numbers.myMap(num => num * 2));
// [2, 4, 6]