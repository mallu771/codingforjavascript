//Find GCD of two numbers

function GCD(a,b){
 
    while(b !==0){
        [a,b] = [b, a%b];
    }
    return a;
}
console.log(GCD(12,18));
