async function addEmployee(employee) {
  try {
    const response = await fetch("/api/employees", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(employee)
    });

    if (!response.ok) {
      throw new Error("Unable to create employee");
    }

    return await response.json();
  } catch (error) {
    console.error(error.message);
    throw error;
  }
}

addEmployee({
  name: "John",
  email: "john@example.com",
  salary: 30000
});

/* HTTP status codes
Code	Meaning
200	OK
201	Created
204	No Content
400	Bad Request
401	Unauthorized
403	Forbidden
404	Not Found
500	Internal Server Error */