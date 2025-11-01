const readline = require("readline-sync");

let employees = [];

function addEmployee() {
  const id = readline.question("Enter Employee ID: ");
  const name = readline.question("Enter Name: ");
  const role = readline.question("Enter Role: ");

  employees.push({ id, name, role });
  console.log("✅ Employee Added Successfully!\n");
}

function listEmployees() {
  console.log("\n=== Employee List ===");
  if (employees.length === 0) return console.log("No employees found.\n");

  employees.forEach((emp, index) => {
    console.log(`${index + 1}. ID: ${emp.id}, Name: ${emp.name}, Role: ${emp.role}`);
  });
  console.log();
}

function searchEmployee() {
  const id = readline.question("Enter Employee ID to search: ");
  const employee = employees.find(e => e.id === id);

  if (employee)
    console.log(`✅ Employee Found: ID=${employee.id}, Name=${employee.name}, Role=${employee.role}\n`);
  else
    console.log("❌ Employee Not Found!\n");
}

function deleteEmployee() {
  const id = readline.question("Enter Employee ID to delete: ");
  const index = employees.findIndex(e => e.id === id);

  if (index !== -1) {
    employees.splice(index, 1);
    console.log("🗑 Employee Deleted Successfully!\n");
  } else {
    console.log("❌ Employee Not Found!\n");
  }
}

function mainMenu() {
  while (true) {
    console.log("=== Employee Management System ===");
    console.log("1. Add Employee");
    console.log("2. List Employees");
    console.log("3. Search Employee");
    console.log("4. Delete Employee");
    console.log("5. Exit");

    const choice = readline.question("Choose an option: ");

    switch (choice) {
      case "1":
        addEmployee();
        break;
      case "2":
        listEmployees();
        break;
      case "3":
        searchEmployee();
        break;
      case "4":
        deleteEmployee();
        break;
      case "5":
        console.log("👋 Exiting... Goodbye!");
        process.exit(0);
      default:
        console.log("❌ Invalid Choice! Please try again.\n");
    }
  }
}

mainMenu();
