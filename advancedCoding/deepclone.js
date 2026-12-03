//Deep clone an object
//Using structuredClone()


const original = {
  name: "Mallikarjun",
  address: {
    city: "Bangalore"
  }
};

//const copy = structuredClone(original);
//Simple alternative (limited):
const copy = JSON.parse(JSON.stringify(original))
   copy.address.city = "Belagavi";
console.log(copy.address.city);
console.log(original.address.city)

//Limitations of JSON cloning include losing undefined, functions, symbols, special object types,
//  and handling circular references incorrectly.