//Retry an API request if it fails
async function retry(fn,retrie = 3, delay = 1000){
    for (let index = 1; index <= retrie; index++) {
        
       try{
        return await fn();
       }
       catch(error){
         if(index === retrie){
           throw error 
         }
          await new Promise((resolve)=> setTimeout(resolve, delay)) 
       } 
       
    }
}
 

async function getData(){
   const response = await fetch("https://jsonplaceholder.typicode.com/users");
   if(!response.ok){
    throw new Error(`Error status ${response.status}`)
   }
   return response.json();
}

retry(getData,3).then(console.log).catch(console.error)