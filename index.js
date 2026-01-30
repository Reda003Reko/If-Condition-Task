// Task 1 Gym Membership calculator

// let membership = 350;

// let numberOfMonths = +prompt("Enter Number Of Months");
// if (numberOfMonths == 6) {
//   membership = membership * numberOfMonths;
//   console.log("The First Price is " + membership + " EGP");
//   let discount = membership * (10 / 100);
//   membership = membership - discount;
//   console.log("Number Of Months are " + numberOfMonths + " Months");
//   console.log("The Discount is " + discount + " EGP");

//   console.log("The Price After Discount is " + membership);
// }
// if (numberOfMonths == 12) {
//   membership = membership * numberOfMonths;
//   console.log("The First Price is " + membership + " EGP");
//   let discount = membership * (15 / 100);
//   membership = membership - discount;

//   console.log("Number Of Months are " + numberOfMonths + " Months");
//   console.log("The Discount is " + discount + " EGP");

//   console.log("The Price After Discount is " + membership);
// }

// let pTraining = confirm("Do You Want Personal Training ?");
// if (pTraining == true) {
//   membership = membership + 200;
//   console.log("The Price With Personal Training is " + membership + " EGP");
// }

// let vat = membership * (14 / 100);
// membership = membership + vat;
// console.log("The VAT Is 14%");
// console.log("The Final Price is " + membership + " EGP");

// ************************************************

// Task 2 Simple Checkout

// let price = 0;

// let yourPrice = +prompt("Enter Your Price");
// let yourQuantity = +prompt("Enter Your Quantity");

// price = yourPrice * yourQuantity;
// console.log("The First Price Is " + price + " EGP");

// if (price >= 1000) {
//   console.log("Free Shipping");
// } else {
//   let shippingCost = 60;
//   price = price + shippingCost;
//   console.log("Shipping Cost is " + 60 + " EPG");
//   console.log("The Price After Shipping Cost is " + price + " EPG");
// }

// let coupon = confirm("Is There A Coupon ?");

// if (coupon == true) {
//   let couponPrice = 10 / 100;
//   let discount = price * couponPrice;
//   price = price - discount;
//   console.log("Coupon = 10%");
//   console.log("Price With Coupon is " + price + " EPG");
// } else {
//   console.log("There's No Coupon");
// }

// let vat = price * (14 / 100);
// price = price - vat;
// console.log("The VAT Is 14%");
// console.log("The Final Price is " + price + " EGP");

// ***********************************************************

// Task 3 El-Mawareth

// let inheritance = +prompt("ما هي قيمة الميراث ؟");
// let wife = confirm("هل الزوجه حية ؟");
// let boys = +prompt("كم عدد الاولاد ؟");
// let girls = +prompt("كم عدد البنات ؟");

// if (wife == true) {
//   let wifeMoney = inheritance * 0.125;
//   inheritance = inheritance - wifeMoney;
//   console.log(wifeMoney + " نصيب الام هو ");

//   if (girls == true) {
//     boys = boys * 2;
//     inheritance = inheritance / (boys + girls);

//     let boyMoney = inheritance * 2;
//     let girlMoney = inheritance;

//     console.log(boyMoney + " نصيب الابن هو ");
//     console.log(girlMoney + " نصيب البنت هو ");
//   } else {
//     let boyMoney = inheritance;
//     console.log(boyMoney + " نصيب الابن هو ");
//   }
// } else {
//   if (girls == true) {
//     boys = boys * 2;
//     inheritance = inheritance / (boys + girls);

//     let boyMoney = inheritance * 2;
//     let girlMoney = inheritance;

//     console.log(boyMoney + " نصيب الابن هو ");
//     console.log(girlMoney + " نصيب البنت هو ");
//   } else {
//     let boyMoney = inheritance;
//     console.log(boyMoney + " نصيب الابن هو ");
//   }
// }
