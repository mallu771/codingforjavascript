//Fetch API data using async/await

async function getData(){
    try{
      const response = await fetch("https://jsonplaceholder.typicode.com/users");
      if(!response.ok)  throw new Error(`this error ${response.status}`)
    
        const users = await response.json();
        console.log(users)
}
catch(error){
    console.log(error)
}

}
//getData();

//Execute multiple API requests in parallel
async function getAPIData(){
    try{
      const [response,res] = await Promise.all([
        fetch("https://jsonplaceholder.typicode.com/users"),
        fetch("https://jsonplaceholder.typicode.com/posts")
      ]);
      if(!response.ok)  throw new Error(`this error ${response.status}`)
    
        const [users,posts] = await Promise.all([
            response.json(),
            res.json()
        ]);
        console.log(users,posts)
        
}
catch(error){
    console.log(error)
}

}
//getAPIData();

//Execute async tasks sequentially

async function processTask(tasks){
    const result = [];
 for (const task of tasks) {
       const process = await task();
        result.push(process)
 }
return result
}
const tasks = [
    ()=>Promise.resolve("task1"),
     ()=>Promise.resolve("task2"),
      ()=>Promise.resolve("task3"),
       ()=>Promise.resolve("task4"),
]

processTask(tasks).then(console.log)

//This is different from Promise.all(), which runs tasks concurrently.