//Recursion means a function calls itself until a stopping condition (base case) is reached.

function factorial(num){
    if(num <= 1) return 1
    return factorial(num-1)*num

} 
console.log(factorial(5))
/* 
Real-world usage:
- Nested comments.
- Folder structures.
- Category trees.
- JSON processing.
- Tree traversal. */