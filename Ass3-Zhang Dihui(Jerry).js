const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
let discountLimit = 300;
let discountMoney = 30;

let carList = [
  { name: "Small Car", price: 45 },
  { name: "Sedan", price: 60 },
  { name: "SUV", price: 85 },
  { name: "Luxury Car",price: 120 },
  { name: "Van", price: 100 },
];

let addService = [
  { name: "GPS Navigation", price: 10 },
  { name: "Child Seat", price: 8 },
  { name: "Insurance", price: 15 },
];

let carCounts = [];
let rentDays = 0; 
let serviceChoose = [];


let allCarCost = 0;
let allServiceCost = 0;
let discount = 0;
let needPay = 0;
let userPayTotal = 0;
let giveBack = 0;


function toWholeNumber(text) {
  let num = Number(text);  
  if (text.trim() === "" || !Number.isInteger(num) || num < 0) {
  return NaN; 
}
  return num;                                     
}


function askCar(i) {
  if (i === carList.length) {
    askDays();
    return;                                         
  }

  let thisCar = carList[i];
  rl.question("How many " + thisCar.name + "s? ", (answer) => {
    let count = toWholeNumber(answer);        
    if (Number.isNaN(count)) {
      console.log("Invalid number. Please enter a whole number (0 or more).");
      askCar(i);                           
      return;                                       
    }
    carCounts.push(count);                      
    askCar(i + 1);                          
  });
}

function askDays() {
  rl.question("\nHow many days do you want to rent? ", (answer) => {
    let days = toWholeNumber(answer);              

    if (Number.isNaN(days) || days === 0) {
      console.log("Invalid rental period. Please enter a whole number of 1 or more.");
      askDays();                              
      return;
    }

    rentDays = days;                              
    askService(0);                                  
  });
}
function askService(i) {
  if (i === addService.length) {
    countAllMoney();
    return;
  }
  let thisService = addService[i];
  rl.question("Do you want " + thisService.name + "? (1=Yes, 0=No): ", (answer) => {
    let choose = toWholeNumber(answer);
    
    if (Number.isNaN(choose) || (choose !== 0 && choose !== 1)) {
      console.log("Invalid choice. Please enter 1 for Yes or 0 for No.");
      askService(i);                            
      return;
    }

    serviceChoose.push(choose);                     
    askService(i + 1);                           
  });
}
function countAllMoney() {
  allCarCost = 0;                                 
  allServiceCost = 0; 
  for (let i = 0; i < carList.length; i++) {
    let oneCarTotal = carCounts[i] * carList[i].price * rentDays;
    allCarCost = allCarCost + oneCarTotal;
  }

  for (let i = 0; i < addService.length; i++) {
    if (serviceChoose[i] === 1) {
      allServiceCost = allServiceCost + addService[i].price;   
    }
  }
  
  if (allCarCost >= discountLimit) {
    discount = discountMoney;                    
  } else {
    discount = 0;                                   
  }

  needPay = allCarCost + allServiceCost - discount;
  console.log("\n===== CITYDRIVE RENTAL RECEIPT =====");
  for (let i = 0; i < carList.length; i++) {
    let linePrice = carCounts[i] * carList[i].price * rentDays;
    console.log(
      carList[i].name + ": " + carCounts[i] + " x $" + carList[i].price.toFixed(2) +
      " x " + rentDays + " days = $" + linePrice.toFixed(2)
    );
  }

  console.log("\nAdditional Services:");
  for (let i = 0; i < addService.length; i++) {
    if (serviceChoose[i] === 1) {
      console.log(addService[i].name + ": $" + addService[i].price.toFixed(2));
    } else {
      console.log(addService[i].name + ": $0.00");
    }
  }
  console.log("\n-----------------------------------");
  console.log("Vehicle rental total: $" + allCarCost.toFixed(2));
  console.log("Additional services: $" + allServiceCost.toFixed(2));
  console.log("Discount: $" + discount.toFixed(2));
  console.log("Final amount: $" + needPay.toFixed(2));
  console.log("-----------------------------------");
  askPay();
}
function askPay() {
  rl.question("\nEnter payment amount: $", function(answer){
    let payNum = Number(answer);                 
    
    if (Number.isNaN(payNum) || payNum < 0) {
      console.log("Invalid payment. Please enter a number of 0 or more.");
      askPay();
      return;
    }

    userPayTotal = userPayTotal + payNum;
    if (userPayTotal < needPay) {
      let owe = needPay - userPayTotal;
      console.log("Insufficient payment. $" + owe.toFixed(2) + " is still outstanding.");
      console.log("Payment received so far: $" + userPayTotal.toFixed(2));
      askPay();
      return;
    }  

    giveBack = userPayTotal - needPay;
    console.log("Payment received: $" + userPayTotal.toFixed(2));
    console.log("Change: $" + giveBack.toFixed(2));
    console.log("\nThank you for choosing CityDrive!");
    rl.close();
});
}

console.log("Welcome to CityDrive Car Rental!");
console.log("Prices per day: Small Car $45 | Sedan $60 | SUV $85 | Luxury Car $120 | Van $100\n");
askCar(0);
