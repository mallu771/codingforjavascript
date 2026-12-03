//Implement Array.prototype.myForEach()
Array.prototype.myForEach = function(callback){

    for (let index = 0; index < this.length; index++) {
        callback(this[index],index, this)
        
    }
};

[10,20,30].myForEach((value,index)=>{
    console.log(index, value)
})

//Implement Array.prototype.myFind()

function myFind(arr,callback){
    for (let index = 0; index < arr.length; index++) {
       if(callback(arr[index],index, arr)){
        return arr[index]
       }
        
    }
    return undefined
}
console.log(myFind([10,20,30,40], num => num > 25))

//Implement a custom bind()
Function.prototype.myBind = function (context, ...args) {
  const fn = this;

  return function (...newArgs) {
    return fn.apply(context, [...args, ...newArgs]);
  };
};

function greet(city) {
  return `Hello ${this.name} from ${city}`;
}

const user = { name: "Mallikarjun" };

const greetUser = greet.myBind(user, "Bangalore");

console.log(greetUser());
// Hello Mallikarjun from Bangalore