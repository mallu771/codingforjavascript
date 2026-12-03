//Implement memoization
//Memoization stores previously calculated results to avoid repeated expensive calculations.

function memoization(fn){
  const map = new Map();
    return function(...args){
         const key = JSON.stringify(args);
         if(map.has(key)){
          return  map.get(key)
         }
      const result = fn.apply(this,args)
        map.set(key,result)

      return result;
    }
}



function square(num){

    console.log("calcutating..")
    return num* num;
}

const memoizeSqure = memoization(square);
console.log(memoizeSqure(5))
console.log(memoizeSqure(5))
console.log(memoizeSqure(5))
