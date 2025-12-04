/**
 * @author Miles Aube
 * @version 1.0.0
 * @date 2025-12-04
 * @fileoverview Calculates total cost of a car based on optional features chosen by the user.
 */

// constants
const BASE_PRICE: number = 25000;
const MAT_COST: number = 500;
const NAV_COST: number = 1000;
const SEAT_COST: number = 500;
const WARRANTY_COST: number = 2500;
const TAX_RATE: number = 0.13;

// variables
let matsChoice: string = "";
let navChoice: string = "";
let seatChoice: string = "";
let warrantyChoice: string = "";

let totalCost: number = BASE_PRICE;
let tax: number = 0;
let finalCost: number = 0;

// input + processing
matsChoice = prompt("Do you want floor mats? (yes/no): ") || "no";
if (matsChoice.toLowerCase() === "yes") {
  console.log("Floor mats added.");
  totalCost += MAT_COST;
}

navChoice = prompt("Do you want a navigation system? (yes/no): ") || "no";
if (navChoice.toLowerCase() === "yes") {
  console.log("Navigation system added.");
  totalCost += NAV_COST;
}

seatChoice = prompt("Do you want heated leather seats? (yes/no): ") || "no";
if (seatChoice.toLowerCase() === "yes") {
  console.log("Heated leather seats added.");
  totalCost += SEAT_COST;
}

warrantyChoice = prompt("Do you want the 5-year warranty? (yes/no): ") || "no";
if (warrantyChoice.toLowerCase() === "yes") {
  console.log("Extended warranty added.");
  totalCost += WARRANTY_COST;
}

// tax + final cost
tax = totalCost * TAX_RATE;
finalCost = totalCost + tax;

// output
console.log("Tax: $" + tax.toFixed(2));
console.log("Final cost: $" + finalCost.toFixed(2));
console.log("\nDone.");