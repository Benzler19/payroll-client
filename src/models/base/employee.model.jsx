import { BaseFetch } from "../main-model"
export default class EmployeeModel extends BaseFetch {
    getEmployeeBy = (data) =>
    this.authFetch({
      url: "employee/getEmployeeBy",
      method: "POST",
      body: JSON.stringify(data),
    })
    getEmployeeById = (data) =>
    this.authFetch({
      url: "employee/getEmployeeById",
      method: "POST",
      body: JSON.stringify(data),
    })
    updateEmployeeById = (data) =>
    this.authFetch({
      url: "employee/updateEmployeeById",
      method: "POST",
      body: JSON.stringify(data),
    })
    updateEmployeeSalary = (data) =>
    this.authFetch({
      url: "employee/updateEmployeeSalary",
      method: "POST",
      body: JSON.stringify(data),
    })
    insertEmployee = (data) =>
    this.authFetch({
      url: "employee/insertEmployee",
      method: "POST",
      body: JSON.stringify(data),
    })
    deleteEmployeeById = (data) =>
    this.authFetch({
      url: "employee/deleteEmployeeById",
      method: "POST",
      body: JSON.stringify(data),
    })
}
