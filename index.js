// atm system 
function atmsys() {
    let pin = "1111";
    let balance = 1000;
    let attempts = 0;

    while (attempts < 3) {
        let inputpin = prompt("ENTER YOUR PIN:");

        if (inputpin === pin) {
            console.log("ACCESS GRANTED");
            console.log("WELCOME TO YOUR ACCOUNT");

            while (true) {
                let choice = prompt(
                    "1- WITHDRAW\n2- DEPOSIT\n3- CHECK BALANCE\n4- CHANGE PIN\n5- EXIT"
                );

                if (choice === "1") {
                    let amount = parseFloat(prompt("ENTER AMOUNT TO WITHDRAW:"));

                    if (isNaN(amount) || amount <= 0) {
                        console.log("INVALID AMOUNT");
                    } 
                    else if (amount > balance) {
                        console.log("INSUFFICIENT BALANCE");
                    } 
                    else {
                        balance -= amount;
                        console.log("WITHDRAWAL SUCCESSFUL");
                        console.log("CURRENT BALANCE: " + balance);
                    }
                }

                else if (choice === "2") {
                    let amount = parseFloat(prompt("ENTER AMOUNT TO DEPOSIT:"));

                    if (isNaN(amount) || amount <= 0) {
                        console.log("INVALID AMOUNT");
                    } 
                    else {
                        balance += amount;
                        console.log("DEPOSIT SUCCESSFUL");
                        console.log("CURRENT BALANCE: " + balance);
                    }
                }

                else if (choice === "3") {
                    console.log("CURRENT BALANCE: " + balance);
                }

                else if (choice === "4") {
                    let newPin = prompt("ENTER NEW 4-DIGIT PIN:");

                    if (/^\d{4}$/.test(newPin)) {
                        pin = newPin;
                        console.log("PIN CHANGED SUCCESSFULLY");
                    } else {
                        console.log("INVALID PIN FORMAT");
                    }
                }

                else if (choice === "5") {
                    console.log("THANK YOU FOR USING THE ATM");
                    break;
                }

                else {
                    console.log("INVALID OPTION");
                }
            }

            return;
        } else {
            attempts++;
            console.log("INCORRECT PIN");
            console.log("ATTEMPTS LEFT: " + (3 - attempts));
        }
    }

    console.log("ACCOUNT LOCKED");
}


// E-Commerce Checkout System

function checkoutSystem() {
    let customerName = prompt("ENTER CUSTOMER NAME:");
    let category = prompt("ENTER PRODUCT CATEGORY (ELECTRONICS/CLOTHING):").toUpperCase();
    let price = parseFloat(prompt("ENTER PRODUCT PRICE:"));
    let quantity = parseInt(prompt("ENTER QUANTITY:"));
    let coupon = prompt("ENTER COUPON CODE:").toUpperCase();
    let payment = prompt("ENTER PAYMENT METHOD (VISA/CASH):").toUpperCase();

    let subtotal = price * quantity;
    let discount = 0;


    if (category === "ELECTRONICS") {
        discount += subtotal * 0.10;
    } else if (category === "CLOTHING") {
        discount += subtotal * 0.20;
    }


    if (coupon === "SAVE10") {
        discount += subtotal * 0.10;
    }

 
    if (payment === "VISA") {
        discount += subtotal * 0.05;
    }

    let afterDiscount = subtotal - discount;


    if (afterDiscount < 0) {
        afterDiscount = 0;
    }

 
    let vat = afterDiscount * 0.14;
    let finalPrice = afterDiscount + vat;

    console.log("\n===== INVOICE =====");
    console.log("CUSTOMER NAME: " + customerName);
    console.log("CATEGORY: " + category);
    console.log("PRICE: " + price);
    console.log("QUANTITY: " + quantity);
    console.log("----------------------------");
    console.log("SUBTOTAL: " + subtotal.toFixed(2));
    console.log("TOTAL DISCOUNT: " + discount.toFixed(2));
    console.log("PRICE AFTER DISCOUNT: " + afterDiscount.toFixed(2));
    console.log("VAT (14%): " + vat.toFixed(2));
    console.log("----------------------------");
    console.log("FINAL PRICE: " + finalPrice.toFixed(2));
    console.log("============================");
}


// University Student Portal



function gradingSystem() {
    let studentName = prompt("ENTER STUDENT NAME:");
    let attendance = parseFloat(prompt("ENTER ATTENDANCE PERCENTAGE:"));
    let midterm = parseFloat(prompt("ENTER MIDTERM SCORE:"));
    let finalExam = parseFloat(prompt("ENTER FINAL EXAM SCORE:"));
    let assignment = parseFloat(prompt("ENTER ASSIGNMENT SCORE:"));
    let tuitionPaid = prompt("IS TUITION PAID? (YES/NO):");

    console.log("==================================");
    console.log("STUDENT GRADING SYSTEM");
    console.log("==================================");

    if (tuitionPaid.toUpperCase() !== "YES") {
        console.log("ACCESS DENIED: TUITION NOT PAID");
        return;
    }

    if (attendance < 75) {
        console.log("STUDENT NAME: " + studentName.toUpperCase());
        console.log("STATUS: FAIL");
        console.log("REASON: LOW ATTENDANCE");
        return;
    }

    let totalScore = (midterm * 0.3) + (finalExam * 0.5) + (assignment * 0.2);

    let grade = "";
    if (totalScore >= 90) {
        grade = "A";
    } else if (totalScore >= 80) {
        grade = "B";
    } else if (totalScore >= 70) {
        grade = "C";
    } else if (totalScore >= 60) {
        grade = "D";
    } else {
        grade = "F";
    }

    let status = (grade === "F") ? "FAIL" : "PASS";

    console.log("STUDENT NAME: " + studentName.toUpperCase());
    console.log("ATTENDANCE: " + attendance + "%");
    console.log("TOTAL SCORE: " + totalScore.toFixed(2));
    console.log("GRADE: " + grade);
    console.log("STATUS: " + status);

    if (grade === "A") {
        console.log("SCHOLARSHIP ELIGIBILITY: QUALIFIED");
    }

    console.log("==================================");
}