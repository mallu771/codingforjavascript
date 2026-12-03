//Transform API data for dropdown
//API Response
const users = [
  { id: 101, firstName: "Rahul", lastName: "Patil" },
  { id: 102, firstName: "Amit", lastName: "Kumar" }
];

//TRansform
const options = users.map((m)=>({
    value : m.id,
    label: `${m.firstName} ${m.lastName}`
}))
console.log(options)