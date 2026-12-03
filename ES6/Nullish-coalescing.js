//Uses the fallback only when the value is null or undefined.
const pageSize = 0;

console.log(pageSize || 10); // 10
console.log(pageSize ?? 10); // 0