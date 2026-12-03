//Implement currying

function add(a){
   return function(b){
       return function(c){
          return  a + b + c;
        }
    }
}

//console.log(add(10)(10)(20))


// arrow function

const add1 = a=>b=>c=> a +b + c;
console.log(add1(10)(20)(30))