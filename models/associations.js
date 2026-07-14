const Employee = require("./Employee");
const Task = require("./Task");
const EmployeeTask = require("./EmployeeTask");

Employee.belongsToMany(Task, {
  through: EmployeeTask,
  foreignKey: "employeeId",
  as: "tasks",
});

Task.belongsToMany(Employee, {
  through: EmployeeTask,
  foreignKey: "taskId",
  as: "employees",
});

module.exports = {
  Employee,
  Task,
  EmployeeTask,
};