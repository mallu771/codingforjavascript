//Implement function composition

const add = n => n+ 10;
const multi = n => n * 2;
function compose(f,g) {
  return value => f(g(value))
}

const result = compose(add,multi)

console.log(result(10))