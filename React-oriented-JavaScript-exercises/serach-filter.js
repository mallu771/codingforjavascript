const employees = [
  { id: 1, name: "John", department: "IT" },
  { id: 2, name: "David", department: "HR" },
  { id: 3, name: "Smith", department: "IT" }
];

function SearchFilter(data, search, department){
   return data.filter((s)=>s.name.toLowerCase().includes(search.toLowerCase()) && s.department === department);

}
console.log(SearchFilter(employees,"i","HR"))