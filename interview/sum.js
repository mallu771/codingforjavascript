//Find all pairs whose sum equals target

function PairSum(arr,target){
    let map1 = new Set();
    let pair = [];
    for (let num of arr) {
        let element = target -num;
        if(map1.has(element)){
          pair.push([element,num])
        }
        map1.add(num)
    }
    return pair;
}


const arr1 = [1, 2, 3, 4, 5, 6, 7];
const target1 = 8;

console.log(PairSum(arr1,target1))