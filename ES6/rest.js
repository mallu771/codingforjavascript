//Collect multiple arguments into an array.
// calling in functional parameter, destructuring assignment

function RestOp(...prices){
     return prices.reduce((sum,price)=> sum+ price,0)
}
console.log(RestOp(100,200,300))