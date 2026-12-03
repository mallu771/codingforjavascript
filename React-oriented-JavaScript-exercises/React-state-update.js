const { useState } = require("react");

const [employee,setemployee] = useState([
    { id: 1, name: "John", active: true },
  { id: 2, name: "David", active: false }
])

function toogleFun(id){
  setemployee((prev)=>
    prev((m=>m.id === id? {...m, active : false}: m))
    )
}
console.log(toogleFun(1))