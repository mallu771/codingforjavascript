//What is a prototype?
//JavaScript objects can inherit properties and methods from other objects through the prototype chain.

//Every ordinary object has an internal prototype reference.

const proto = {
    name:"mallu"
}

console.log(proto.toString())

//Why does toString() work even though we didn't define it?

//Because it is inherited from Object.prototype.