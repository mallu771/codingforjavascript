function DuplicateNumber(arr){

    let seen = new Set();
    let duplicate = new Set();
    
    for (let num of arr) {
        if(seen.has(num)){
            duplicate.add(num)
        }
        else{
            seen.add(num)
        }
    }

    return [...duplicate]
}

console.log(DuplicateNumber([10,40,30,20,40,10]))