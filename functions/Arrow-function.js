const calculateTotal = (price, quantity) => {
  return price * quantity;
};

console.log(calculateTotal(500, 3)); // 1500

/* Arrow functions are particularly common in React:
const Employee = ({ name }) => {
  return <h2>{name}</h2>;
};


Important difference: Arrow functions do not have their own this */