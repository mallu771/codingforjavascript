//async/await provides a more readable way to work with Promises.
async function getUser() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users/1"
    );

    if (!response.ok) {
      throw new Error("User not found");
    }

    const user = await response.json();

    console.log(user);
  } catch (error) {
    console.error(error.message);
  }
}

getUser();