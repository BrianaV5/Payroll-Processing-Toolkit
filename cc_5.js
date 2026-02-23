//step 2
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
//console.log(employees);
//step 3
function calculateBasePay(rate, hours){
    if (hours > 40) {
        hours = 40;
    } 
    return rate * hours;
}

//step 4 
function calculateOvertimePay(rate, hours) {
    if (hours > 40) {
        let overtimeHours = hours - 40;
        return overtimeHours * rate * 1.5;
    } else {
        return 0;
    }
}
//step 5 
function calculateTaxes(grossPay) {
        let taxes = grossPay * 0.15;
        let netPay = grossPay - taxes;//per rubric this step must include net pay 
        return netPay; 
    }

//step 6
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
//step 7 
for (let employee of employees) {
    console.log(processPayroll(employee));
}