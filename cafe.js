console.log(`--- Corner Cafe is open ---`);

// cafe.js - შეკვეთის სისტემა - გემრიელად მიირთვით ._.
// მამი, მამი ლიმონს ფრთები აქვსო...

const cafeName = `Corner Cafe`;

const userName = `Nino`;
let drinkName = `Latte`;
let cupCount = 1;

let totalPrice = 6
let isPaid = false;

/* 
პატარა იმპროვიზაცია :D
DO NOT TOUCH
*/
const cafeBanner = `===========================\n        ${cafeName}        \n===========================`;
const thankYou = `===========================\n      Thank you, ${userName}!\n===========================`;

console.log(`${cafeBanner}`);
// console.log(`===========================`);
// console.log(`        ${cafeName}        `);
// console.log(`===========================`);

console.log(`Customer:   ${userName}`);
console.log(`Order:      ${cupCount} x ${drinkName}`);
console.log(`Total:      ${totalPrice} GEL`);
console.log(`Paid:       ${isPaid}`);

console.log(`${thankYou}`);
// console.log(`===========================`);
// console.log(`      Thank you, ${userName}!`);

console.log(`\n${typeof userName} \n${typeof cupCount} \n${typeof isPaid} \n`);


// ბონუსი 1: ცვლილება ძველ კოდს არ ცვლის, რადგან ცვლილება ხდება ამ კოდის შემდეგ
const orderLine = `Order: ${cupCount} x ${drinkName}`;
console.log(`${orderLine} \n`);

// ბონუსი 1: ცვლილება ხდება სწორედ ამ კოდიდან 
cupCount = cupCount + 1;

totalPrice = totalPrice + 6;
isPaid = true;

console.log(`------ After Changes ------`);
console.log(`${cafeBanner}`);
// console.log(`===========================`);
// console.log(`        ${cafeName}        `);
// console.log(`===========================`);
console.log(`Customer:   ${userName}`);
console.log(`Order:      ${cupCount} x ${drinkName}`);
console.log(`Total:      ${totalPrice} GEL`);
console.log(`Paid:       ${isPaid}`);
console.log(`${thankYou}`);
// console.log(`===========================`);
// console.log(`      Thank you, ${userName}!`);


/* 
ბონუსი 2:
ტელეფონის ნომერი string იმიტომ არის, რადგან იგი შეიცავს + და დეფისს,
ხოლო მაგიდის ნომერი მხოლოდ number იმიტომ არის, რადგან იგი არ შეიცავს + ან დეფისს.
*/

let phoneNumber = `+995 555 911 911`;
let tableNumber = 1;

console.log(`\n${typeof phoneNumber} \n${typeof tableNumber}\n`);

console.log(`გოგა შენს ინსტრუქციას მივყევი და სხვა სახელები დავარქვი... მერე ვნახე სლაიდშოუ...`)
