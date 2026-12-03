//some() and every()

//some(): At least one item satisfies the condition.
//every(): All items must satisfy the condition.
const marks = [75, 80, 90, 45];

console.log(marks.some(mark => mark < 50)); 
// true

console.log(marks.every(mark => mark >= 35));
// true