//What is a Promise?
//A Promise represents the eventual result of an asynchronous operation.
//A Promise has three states:
//Pending:Operation is still in progress
//(Fulfilled)or resolve : Operation succeeded
//(Rejected) : Operation failed

const payment = new Promise((resolve,reject)=>{
    let paymentSuccess = true;
    if(paymentSuccess){
        resolve("Payment Success");
    }
    else{
        reject(new Error("payment Failed"))
    }
})

payment.then(res => console.log(res)).catch(err=> console.log(err.message)).finally("payment complated")