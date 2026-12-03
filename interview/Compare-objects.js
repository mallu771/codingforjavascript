//Compare two objects and determine whether their contents are equal, including nested objects and arrays.

function compareObject(a,b){

    if(Object.is(a,b)){
        return true
    }
    if(a === null || b === null || typeof a!=="object" || typeof b !== "object"){
        return false
    }
    if(Array.isArray(a) !== Array.isArray(b)){
        return false
    }
    let keyA = Object.keys(a);
    let keyB = Object.keys(b)
    if(keyA.length !== keyB.length){
        return false
    }
for (const key of keyA) {
    if (
      !Object.hasOwn(b, key) ||
      !deepEqual(a[key], b[key])
    ) {
      return false;
    }
  }
    return true
}

const obj1 = {
  name: "Rahul",
  age: 266,
  address: {
    city: "Bangalore"
  }
};

const obj2 = {
  name: "Rahul",
  age: 25,
  address: {
    city: "Bangalore"
  }
};

console.log(compareObject(obj1,obj2))