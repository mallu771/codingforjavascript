//Fix the var loop closure problem
//problem

for (var index = 0; index < 3; index++) {
    setTimeout(()=>console.log(index),100)
    
}

//solution

for (let index = 0; index < 3; index++) {
    setTimeout(()=>console.log(index),100)
}

//Why? let creates a separate block-scoped binding for each loop iteration.