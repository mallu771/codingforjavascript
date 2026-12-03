//Create a rate limiter
//Allow a maximum number of function calls within a given time window.

//Example: Allow only 3 API calls in 5 seconds.

function RateLimit(fn, limit, interval){
  let count = 0;
 
  setTimeout(()=>{
       count = 0
  }, interval)
  return function(...args){
      if(count>= limit){
        console.log("Rate limit exceeded");
        return
      }
      count++;
     return fn.apply(this,args);
      
  }

}
function ApiCall(){
    console.log("API successful")
}

const limit = RateLimit(ApiCall,3,5000);

limit();
limit();
limit();
limit();
limit();

