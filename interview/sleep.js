//Implement sleep() using async/await
//Problem: Pause asynchronous execution for a specified number of milliseconds.

function slep(time){
  return new Promise(resolve=>
    setTimeout(resolve, time)
   )
}
async function main(){
    console.log("first");
   await slep(2000);
    console.log("third")
}
main();