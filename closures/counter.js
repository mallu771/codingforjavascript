//Create a counter using closure
//closure allows inner function to access varible its outside laxical scope after even outer function is finished executing

function createCounter(){
  let count =0;
   return function(){
        count++;
        return count;
    }
}
const counter = createCounter();
//console.log(counter())
//console.log(counter())

//Create a private variable

//The variable balance cannot be accessed directly outside the closure.

function BankAccount(initialbal){
    let balance = initialbal;
    return{
        deposit(amount){
            balance += amount;
            return balance;
        },
        withdraw(amount){
            balance -= amount
            return balance;
        },
        getBalanceDisplay(){
            return balance;
        }
    }
}
const account = BankAccount(0);
console.log(account.deposit(4000));
console.log(account.withdraw(1000))
console.log(account.getBalanceDisplay())