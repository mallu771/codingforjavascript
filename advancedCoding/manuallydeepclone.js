//Implement a deep clone manually

function deepClone(value){
 if(value===null || value !== Object){
    return value;
 }
if(Array.isArray(value)){
   return  value.map((item)=>deepClone(item))
}
let result = {}
for (const item of value) {
   if(Object.hasOwn((value,key))){
      result[key] = deepClone(result[value])
   }
}
return result;
}


const original = {
  name: "Mallikarjun",
  address: {
    city: "Bangalore"
  }
};


const copy = deepClone(original);
   copy.address.city = "Belagavi";
console.log(copy.address.city);
console.log(original.address.city);

//This version is suitable for basic objects and arrays,
//  but does not handle circular references, Date, Map, Set or custom prototypes.