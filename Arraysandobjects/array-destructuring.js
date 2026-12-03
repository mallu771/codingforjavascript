 //array-destructing: variables are stored on sequence position(index) in []; but order is mentain
 const users = [1,"mallu","bengalore"];

 const [id,...other] = users;
 console.log(id,other)