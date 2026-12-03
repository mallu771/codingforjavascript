//Shallow copy
//Copies the first level but shares nested object references.

const original = {
  name: "John",
  address: {
    city: "Belagavi"
  }
};

const copy = { ...original };

copy.name = "David";
copy.address.city = "Bengaluru";

console.log(original.name);         // John
console.log(original.address.city); // Bengaluru