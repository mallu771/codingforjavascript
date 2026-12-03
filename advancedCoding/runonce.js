//Implement a function that runs only once

function Once(fn){
   let one = false;
   let result;
   return function(...args){
     if(!one){
        one = true;
       result =  fn.apply(this,args)
     }
     
    }
    return result
}

function runOnce(){
    console.log("hello");
    return console.log("executed!")
}
const run = Once(runOnce);
 run();
 run();
 run();