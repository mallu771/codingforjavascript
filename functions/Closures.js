//A closure occurs when a function retains access 
// to variables from its lexical environment, even after its outer function has finished executing.
//Real-world example: Bank account

function createAccount(initialBalance) {
  let balance = initialBalance;

  return {
    deposit(amount) {
      balance += amount;
      return balance;
    },

    withdraw(amount) {
      if (amount > balance) {
        return "Insufficient balance";
      }

      balance -= amount;
      return balance;
    },

    getBalance() {
      return balance;
    }
  };
}

const account = createAccount(10000);

console.log(account.deposit(2000));  // 12000
console.log(account.withdraw(3000));// 9000
console.log(account.getBalance());  // 9000

/* Why use a closure?
- Keeps variables private.
- Preserves state between function calls.
- Helps build reusable function factories.
- Useful in debouncing and throttling */