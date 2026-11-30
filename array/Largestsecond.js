//Find the second-largest number

function LargestNumber(arr){
    let unique = [...new Set(arr)];
    unique.sort((a,b)=> b-a);
    return unique[1];
}

//console.log(LargestNumber([10,30,20,30,40,50]));

//without built-in methods

function SecondLargest(arr){

    let largest = -Infinity;
    let second = -Infinity;

    for (const num of arr) {
        if(num> largest){
            second = largest;
            largest = num;
        }
        else if(num !== largest && num > second){
            second = num;
        }


    }
    return second === -Infinity ? null : second;

}
console.log(SecondLargest([10,30,50,20,60]))