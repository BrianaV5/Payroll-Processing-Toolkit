//step 2 employee array
const employees = [
    {
        name: "Joe Smith",
        hourlyRate: 15,
        hoursWorked: 40
    },
    {
        name: "Meghan Johnson",
        hourlyRate: 19,
        hoursWorked: 50
    },
    {
        name: "Lily Brown",
        hourlyRate: 14,
        hoursWorked: 45
    },
    {
        name: "Micheal Jackson",
        hourlyRate: 24,
        hoursWorked: 25
    },
    {
        name: "Liam Rocky",
        hourlyRate: 13,
        hoursWorked: 30
    }
];
//test console.log(employees);
//step 3 Calculate basePay with max 40 hours 
function calculateBasePay(rate, hours){
    if (hours > 40) {
        hours = 40;
    } 
    return rate * hours;
}

//step 4 Calculate overtimePay for hours that exceed 40
function calculateOvertimePay(rate, hours) {
    if (hours > 40) {
        let overtimeHours = hours - 40;
        return overtimeHours * rate * 1.5;
    } else {
        return 0;
    }
}
//step 5 Calculate taxes and netPay
function calculateTaxes(grossPay) {
        let taxes = grossPay * 0.15;
        let netPay = grossPay - taxes;//per rubric this step must include net pay 
        return netPay; 
    }

//step 6 Process payroll for employees using functions
function processPayroll(employee) {
    let basePay = calculateBasePay(employee.hourlyRate, employee.hoursWorked);
    let overtimePay = calculateOvertimePay(employee.hourlyRate, employee.hoursWorked);
    let grossPay = basePay + overtimePay;
    let netPay = calculateTaxes(grossPay);
    return {
        name: employee.name,
        basePay: basePay,
        overtimePay: overtimePay,
        grossPay: grossPay,
        netPay: netPay
    };
}
//step 7 Loop through all employees
for (let employee of employees) {
    console.log(processPayroll(employee));
}