//Find the largest number in an array
function LargestNumber(arr){
   let first = arr[0];
   for (const element of arr) {
      if(element > first){
        first = element;
      }
   }
   return first

}
 console.log(LargestNumber([10,39,40,2,20,5]))