//A callback is a function passed to another function to be called later or during its execution.

//Real-world example: Process a payment.
function Payment(callback,amount){
   console.log("payment processing "+amount);
  return callback("payment seccussful");
}

function paymentProcess(message){
    console.log(message)
}

console.log(Payment(paymentProcess,5000))