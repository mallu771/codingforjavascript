//Custom filter
Array.prototype.myFilter=function (callback, thisArg){
 let results = [];
   for (let i = 0; i < this.length; i++) {
     if(i in this){
    if(callback.call(thisArg,this[i],i,this))
    {
        results.push(this[i])
    }
    
   }
}
   return results
}



const numbers = [10, 15, 20, 25, 30];

console.log(numbers.myFilter(num => num > 20))