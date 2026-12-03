//Find object keys with duplicate values
function duplicateValue(obj){
    const groups = {};
    for (const key in obj) {
        if(Object.hasOwn(obj,key)){
            const value = obj[key];
          
            if(!groups[value]){
                groups[value] = []
            }
            groups[value].push(key)
             console.log(groups[value])
        }
    }

    const result = {}
    for (const value in groups) {
       
        if(groups[value].length > 1){
            result[value] = groups[value]
            
        }
    }
    return result;
}

const obj = {
  name: "Rahul",
  city: "Bangalore",
  country: "India",
  location: "Bangalore",
  state: "Karnataka"
};

console.log(duplicateValue(obj))
//output: {Bangalore: ["city", "location"]}