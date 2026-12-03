
function Pagination(arr,page,pageSize){

    let indexSatrt = (page-1)*pageSize;
    return arr.slice(indexSatrt, indexSatrt + pageSize)
}

const records = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1
}));

console.log(Pagination(records,2,10))