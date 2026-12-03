//Create a Promise

/* const promise = new Promise((resolve, reject)=>{

    let name = true;
    if(name){
        resolve("its succuss")
    }
    else{
        reject("its failed")
    }
})
promise.then(success=>console.log(success)).catch(error=> console.log(error)
); */

//Implement a delay function using Promise

function delay(m){
   return new Promise(resolve=> setTimeout(resolve, m))
}

async function Execute(){
    console.log("first");
   await delay(2000);
    console.log("after 2sec last")
}


Execute();