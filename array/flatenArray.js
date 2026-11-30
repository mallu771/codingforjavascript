//Flatten a nested array  INPUT: [1, [2, 3], [4, [5, 6]]]
/* 
function flattenArray(arr){

    return arr.flat(Infinity)

} */
//console.log(flattenArray([[1, [2, 3], [4, [5, 6]]]]));

//without flat()

function FlattenArray1(arr){
    const result = [];
    for (let item of arr) {
       
        if(Array.isArray(item)){
            result.push(...FlattenArray1(item));
        }
        else{
            result.push(item)
        }
    }
    return result;
}

console.log(FlattenArray1([1, [2, 3], [4, [5, 6]]]))