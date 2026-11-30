//Find two numbers whose sum equals target

function TargetNumber(array,target){
  
    let mapNum = new Map();

    for (let index = 0; index < array.length; index++) {
        const element = target - array[index];
        
        if(mapNum.has(element)){
         
          return  [mapNum.get(element),index]
        }
        mapNum.set(array[index],index)
    }
   return [];
}
console.log(TargetNumber([5,4,2,8,3],6))