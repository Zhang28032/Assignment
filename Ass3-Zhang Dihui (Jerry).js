const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("Welcome to CityDrive Car Rental!");
console.log("Prices per day: Small Car $45 | Sedan $60 | SUV $85 | Luxury Car $120 | Van $100");
const cars = [
    { name: "Small Car", pricePerDay: 45 },
    { name: "Sedan", pricePerDay: 60 },
    { name: "SUV", pricePerDay: 85 },
    { name: "Luxury Car", pricePerDay: 120 },
    { name: "Van", pricePerDay: 100 }
];

const extra = [
    { name: "GPS Navigation", price: 10 },
    { name: "Child Seat", price: 8 },
    { name: "Insurance", price: 15 }
];

let carQuantities = []; 
let serviceChoices = [];     
let carTotal = 0;       
let serviceTotal = 0;       
let discountAmount = 0;     
let finalAmount = 0;     

function calculateDiscount(carSum) {
    if (carSum >= 300) {
        return 30;
    } else {
        return 0;
    }
}

function printReceipt() {
    console.log("\n===== CITYDRIVE RENTAL RECEIPT =====");

    for (let i = 0; i < cars.length; i++) {
        let lineCost = carQuantities[i] * cars[i].pricePerDay * rentalDays;
        console.log(`${cars[i].name}: ${carQuantities[i]} x $${cars[i].pricePerDay} x ${rentalDays} days = $${lineCost.toFixed(2)}`);
    }
    console.log("\nAdditional Services:");
    for (let i = 0; i < extra.length; i++) {
        if (serviceChoices[i] == 1) {
            console.log(`${extra[i].name}: $${extra[i].price.toFixed(2)}`);
        } else {
            console.log(`${extra[i].name}: $0.00`);
        }
    }

    console.log("-----------------------------------");
    console.log(`Vehicle rental total: $${carTotal.toFixed(2)}`);
    console.log(`Additional services: $${serviceTotal.toFixed(2)}`);
    console.log(`Discount: $${discountAmount.toFixed(2)}`);
    console.log(`Final amount: $${finalAmount.toFixed(2)}`);
    console.log("-----------------------------------\n");
}
function askPayment() {
    rl.question("Enter payment amount: $ ", function(Pay) {
        let payNum = Number(Pay);

        if (payNum < finalAmount) {
            let outstanding = finalAmount - payNum;
            console.log(`Insufficient payment. $${outstanding.toFixed(2)} is still outstanding.`);
            console.log(`Payment received so far: $${payNum.toFixed(2)}\n`);
            askPayment();
        } else {
           
            let change = payNum - finalAmount;
            console.log(`Payment received: $${payNum.toFixed(2)}`);
            console.log(`Change: $${change.toFixed(2)}`);
            console.log("\nThank you for choosing CityDrive!");
            rl.close(); 
        }
    });
}

let rentalDays = 0; 
rl.question(`How many ${cars[0].name}? `, function(q1) {
    carQuantities[0] = Number(q1);
    rl.question(`How many ${cars[1].name}? `, function(q2) {
        carQuantities[1] = Number(q2);
        rl.question(`How many ${cars[2].name}? `, function(q3) {
            carQuantities[2] = Number(q3);
            rl.question(`How many ${cars[3].name}? `, function(q4) {
                carQuantities[3] = Number(q4);
                rl.question(`How many ${cars[4].name}? `, function(q5) {
                    carQuantities[4] = Number(q5);
                    rl.question("\nHow many days do you want to rent? ", function(daysInput) {
                        rentalDays = Number(daysInput);
                        rl.question("\nDo you want GPS Navigation? (1=Yes, 0=No): ", function(s1) {
                            serviceChoices[0] = Number(s1);
                            rl.question("Do you want Child Seat? (1=Yes, 0=No): ", function(s2) {
                                serviceChoices[1] = Number(s2);
                                rl.question("Do you want Insurance? (1=Yes, 0=No): ", function(s3) {
                                    serviceChoices[2] = Number(s3);
                                    carTotal = 0;
                                    for(let i=0; i<cars.length; i++){
                                        carTotal += carQuantities[i] * cars[i].pricePerDay * rentalDays;
                                    }
                                    serviceTotal = 0;
                                    for(let i=0; i<extra.length; i++){
                                        if(serviceChoices[i] ==1){
                                            serviceTotal += extra[i].price;
                                        }
                                    }
                                    discountAmount = calculateDiscount(carTotal);
                                    finalAmount = carTotal + serviceTotal - discountAmount;
                                    printReceipt();
                                    askPayment();
                                });
                            });
                        });
                    });
                });
            });
        });
    });
});
