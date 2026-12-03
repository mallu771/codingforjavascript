//Deep copy
//Copies nested objects independently.

const original = {
  name: "John",
  address: {
    city: "Belagavi"
  }
};

const copy = structuredClone(original);

copy.address.city = "Bengaluru";

console.log(original.address.city); // Belagavi
console.log(copy.address.city);     // Bengaluru

/* Other copying techniques
Method	Type	Limitation
{ ...obj }	Shallow	Nested objects shared
Object.assign()	Shallow	Nested objects shared
array.slice()	Shallow	Nested objects shared
structuredClone()	Deep	Cannot clone functions and some special values
JSON stringify/parse	Limited deep clone	Loses several JavaScript types and circular references */

//Real-world React example:
//Incorrect:
user.address.city = "Bengaluru";
setUser(user);
//Correct:
setUser(prev => ({
  ...prev,
  address: {
    ...prev.address,
    city: "Bengaluru"
  }
}));

//React state should be updated immutably so React can detect changes reliably.