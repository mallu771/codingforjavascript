//What is Fetch API?
//Fetch is a browser API used to send HTTP requests and receive responses from servers.

//Real-world example: Fetch employees from a Node.js backend.

async function getEmployees() {
  try {
    const response = await fetch("/api/employees");

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();

    console.log(data);
  } catch (error) {
    console.error("API error:", error.message);
  }
}

getEmployees();

/* HTTP methods
Method	Purpose	Example
GET	Retrieve data	Get all employees
POST	Create data	Register employee
PUT	Replace a resource	Replace employee details
PATCH	Partially update	Update employee salary
DELETE	Delete data	Remove employee */