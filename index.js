function showWelcomeMessage() {
    console.log("Welcome to Mario's Pizza");
}
function greetCustomer(name) {
    console.log(`Hello ${name}! Welcome to Mario's Pizza!`);

}
const name = "John";
showWelcomeMessage();
greetCustomer("Andreas");
greetCustomer("Yacine");
greetCustomer("Ahmed");

function calculatePizzaPrice(pizzaPrice, quantity, ) {
   return pizzaPrice * quantity;
}
const pizzaPrice = 12;
const quantity = 3;

const totalPrice = calculatePizzaPrice(pizzaPrice, quantity);
console.log(`Total price: $${totalPrice}`);

function getDiscount(totalPrice, discount) {
    return totalPrice * discount;
}
getDiscount(20, 0);  // 0
getDiscount(35, 0.14);  // 5
getDiscount(75, 0.13);  // 10
getDiscount(120, 0.125); // 15

function calculateFinalPrice(totalPrice, discount) {
    const discountAmount = getDiscount(totalPrice, discount);
    return totalPrice - discountAmount;
}

