//Find the frequency of array elements

function frequency(arr){

  return  arr.reduce((result, item)=>{ result[item]= (result[item]|| 0)+ 1;
    return result;
    },{})

}
console.log(frequency(["apple", "banana", "apple", "orange", "banana", "apple"]));