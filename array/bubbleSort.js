//Sort array without using sort()

function SortArray(arr){

  let result = [...arr];
  
 for (let i = 0; i < result.length; i++) {
   for (let j = 0; j < result.length-i-1; j++) {
    if(result[j] > result[j+1]){
       [result[j],result[j+1]] = [result[j+1],result[j]]
    }
    
   }
    
 }
  

  return result

}

//console.log(SortArray([3,4,1,5,2]))

