//Real-world example: Register a user, then send a welcome email.

function Register(){
   return  Promise.resolve({
        id:101,
        name:"Mallu"
    })
}
   function Email(user){
       return Promise.resolve(`${user.name}: send email`)
   }

Register().then(user =>Email(user)).then(res=>console.log(res)).catch(err=>console.log(err));