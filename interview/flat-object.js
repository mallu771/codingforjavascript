//Convert a nested object into a single-level object using dot-separated keys.
function flatObject(obj, prefix="",result ={}){

    for (const key in obj) {
        if (Object.hasOwn(obj, key)){
            let newkey =prefix ? `${prefix}.${key}`: key ;
            const value = obj[key];
            if(value !== null && !Array.isArray(value) && typeof value === "object"){
                flatObject(value, newkey, result)
            }
            else{
                result[newkey] = value
            }
        };
        
        
        
        
    }
    return result

}

const obj = {
  name: "Rahul",
  address: {
    city: "Bangalore",
    state: "Karnataka"
  },
  skills: {
    frontend: {
      primary: "React",
      secondary: "JavaScript"
    }
  }
};

console.log(flatObject(obj))