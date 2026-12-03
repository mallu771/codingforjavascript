//Paginate an array

function pagination(arr, page,pagesize){
     let startindex = (page-1)*pagesize;
    return arr.splice(startindex, startindex+pagesize) 
}

const data = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log(pagination(data,2,3));

//formula:  startIndex = (page - 1) * pageSize;

// Calculate cart total

const cart = [
  { name: "Laptop", price: 50000, quantity: 1 },
  { name: "Mouse", price: 500, quantity: 5 },
  { name: "Keyboard", price: 3000, quantity: 5 }
];
const total = cart.reduce((sum, item)=>{
   return sum + item.price *item.quantity;
},0)
console.log(total)