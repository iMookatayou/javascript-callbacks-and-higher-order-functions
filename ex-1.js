// Exercise #1: For Each Function
const employeeSalaries = [20005, 40000, 32000, 14500, 344000];

function addSalary5000(previousSalary) {
  // Start coding here
  return previousSalary + 5000;
}

function forEach(array, operation) {
  // Start coding here
  let result =[];
  for (let item of array) {
    result.push(operation(item));
  }
  return result
}

// Using `forEach` function here
let newEmployeeSalaries = forEach(employeeSalaries, addSalary5000);
console.log(newEmployeeSalaries); // [25005, 45000, 37000, 19500, 349000]

/*
====================================

1. ใน Exercise นี้ ฟังก์ชันใดเป็น Callback Function?
addSalary5000 เป็น callback function ดูได้จากมี function ที่เรียกใช้งาน function นี้

2. ใน Exercise นี้ ฟังก์ชันใดเป็น Higher Order Function?
forEach เป็น Higher Order Function ดูจากมีการ callback เรียก function อื่นมาช่วย
====================================
*/
