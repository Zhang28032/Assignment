const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});


let disLine = 300;
let discounT = 30;


let cars = [
  { name: "Small Car", price: 45 },
  { name: "Sedan", price: 60 },
  { name: "SUV", price: 85 },
  { name: "Luxury Car", price: 120 },
  { name: "Van", price: 100 },
];


let extra = [
  { name: "GPS Navigation", price: 10 },
  { name: "Child Seat", price: 8 },
  { name: "Insurance", price: 15 },
];

let carnum = []; 
let sel = [];
let serSum = 0;
let Lastmoney = 0;
let dis = 0;
let zhaoling = 0;


function askCar(i) {
  if (i == cars.length) {
    askDays();
    return;
  }
  let car = cars[i];
  rl.question("How many " + car.name + "? ", function(answer) {
    let num = Number(answer);
    carnum.push(num);
    askCar(i + 1);
  });
}
let days = 0;
function askDays() {
  rl.question("How many days do you want to rent? ", function(answer) {
    let dayNum = Number(answer);
    
    days = dayNum;
    askFuwu(0);
  });
}

function askFuwu(i) {
  if (i == extra.length) {
    jisuan();
    return;
  }
  let ser = extra[i];
  rl.question("Do you want " + ser.name + "? (1=Yes, 0=No): ", function(answer) {
    let choose = Number(answer);
    
    sel.push(choose);
    askFuwu(i + 1);
  });
}
let carSum = 0;
function jisuan() {
  carSum = 0;
  for (let i = 0; i < cars.length; i++) {
    
    let danjia = cars[i].price;
    let shuliang = carnum[i];
    let yiTian = shuliang * danjia;
    let zongjia = yiTian * days;

    carSum = carSum + zongjia;
  }
  serSum = 0;
  for (let i = 0; i < extra.length; i++) {
    if (sel[i] === 1) {
      serSum += extra[i].price;
    }
  }
  dis = 0;
  if (carSum >= disLine) {
    dis = discounT;
  }
  Lastmoney = carSum + serSum - dis;

  console.log("----- CITYDRIVE RENTAL RECEIPT -----");
  for (let i = 0; i < cars.length; i++) {
     let linePrice = carnum[i] * cars[i].price * days;
     console.log(
      cars[i].name + ": " + carnum[i] + " x $" + cars[i].price.toFixed(2) +
      " x " + days + " days = $" + linePrice.toFixed(2)
    );
  }
  console.log("Additional Services:");
  for (let i = 0; i < extra.length; i++) {
    if (sel[i] == 1) {
      console.log(extra[i].name + ": $" + extra[i].price.toFixed(2));
    } else {
      console.log(extra[i].name + ": $0.00");
    }
  }

  console.log("----------------------------------");
  console.log("Vehicle rental total: $" + carSum.toFixed(2));
  console.log("Additional services: $" + serSum.toFixed(2));
  console.log("Discount: $" + dis.toFixed(2));
  console.log("Final amount: $" + Lastmoney.toFixed(2));
  console.log("----------------------------------");

  askPay();
}
let paid = 0;
function askPay() {
  rl.question("Enter payment amount: $", function(answer){
    let pay = Number(answer);
    
    paid = paid + pay;

    if (paid < Lastmoney) {
    let owe = Lastmoney - paid;
    console.log("Insufficient payment. $" + owe.toFixed(2) + " is still outstanding.");
    console.log("Payment received so far: $" + paid.toFixed(2));
    askPay();
    return;
    }  

    zhaoling = paid - Lastmoney;
    console.log("Payment received: $" + paid.toFixed(2));
    console.log("Change: $" + zhaoling.toFixed(2));
    console.log("Thank you for choosing CityDrive!");
    rl.close();
  });
}

console.log("Welcome to CityDrive Car Rental!");
console.log("Prices per day: Small Car $45 | Sedan $60 | SUV $85 | Luxury Car $120 | Van $100\n");
askCar(0);
