const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const EmployeeTask = sequelize.define(
  "employee_tasks",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = EmployeeTask;