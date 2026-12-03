//An inner function can access variables from its outer function.

function outer() {
  const company = "ABC";

  function inner() {
    console.log(company);
  }

  inner();
}

outer(); // ABC