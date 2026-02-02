// Print Hello //
for (let i = 0; i < 5; i ++) {
    console.log("Hello World")
}
for (let a = 0; a < 4; a += 1) {
    console.log("Good Night!")
}
for (w = 2; w <= 12; w += 2) {
    console.log("Welcome Home")
}
for (h = 5; h < 51; h += 5) {
    console.log("I love coding")
}

// Print Array //
const fruits = ["Pear", "Orange", "Banana", "Tomato", "Pepper"];
for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i])
}
const fruitz = ["red", "blue", "green"];
for (a = 0; a < fruitz.length; a +=1) {
    console.log(fruitz[a])
}
const random = ["car", "bike", "bus", "train", "plane"];
for (c = 0; c < random.length; c +=1) {
    console.log(random[c])
}

// Password request//
// let password;
// const correctPassword = "11111";

// while (password !== correctPassword) {
//     password = prompt("Enter Password");
// }
// if (password === correctPassword) {
//     console.log("Password Accepted!")
// }

// let pin;
// const correctPin = "1234";

// while (pin !== correctPin) {
//     pin = prompt("Enter Pin");
// }
// if (pin === correctPin) {
//     console.log("Pin accepted!")
// }

// let userName;
// const adminUsername = "admin";

// while (userName !== adminUsername) {
//     userName = prompt("Type in your Username!")
// }
// if (userName === adminUsername) {
//     console.log("Admin logged in successfully")
// }

// Rolling Dice//
let dice;
do {
    dice = Math.floor(Math.random() * 6) + 1;
    console.log("Rolled:", dice);
} while (dice !== 6)
    
console.log("You rolled a 6!")

let randomNum;
do {
    randomNum = Math.floor(Math.random() * 12) + 1;
    console.log("Your number is", randomNum)
} while (randomNum !== 12)

console.log("You won a 12!")

let randomObj;
do {
    randomObj = Math.floor(Math.random() * 2) + 1
    console.log("This is tails")
} while (randomObj !== 2) 
console.log("This is Heads")


//Jumping to number 6 Random Number (completed at first try)//
let randomOdd;
do {
    randomOdd = Math.floor(Math.random() * 10);
        console.log("You magic number is", randomOdd)
} while (randomOdd !== 5) 
    console.log("You won the magic number 5")

// completed at first try//
const names = ["April", "June", "People", "Hopper"];

for (i = 0; i < names.length; i++) {
    console.log(`Hello ${names[i]}`)
}

// Question 7//
const srt = "Javascript";
for (let char of srt.toLowerCase()) {
    console.log(char)
}

const example = "Unstoppable";
for (let char of example.toUpperCase()) {
    console.log(char)
}

// Question 8//
const array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];
for (let num of array) {
    if (num % 2 === 0) {
    console.log(num)
}
}

// Got it at first try question 9//
const userAray = ["user1", "user2", "userx", "user3", "user4", "user5", "admin"];
for (let user of userAray) {
    if (user === "admin") {
        console.log("Access granted")
    } else console.log("Access denied")
}

let isLoggedIn = false;

while (!isLoggedIn) {
    isLoggedIn = Math.random() > 0.5;
    if (!isLoggedIn) {
        console.log("Not Logged In")
    }
}
console.log("Welcome to page")
console.log(isLoggedIn)

let taskDone = false;

while (!taskDone) {
    taskDone = Math.random() > 0.8;
    if (!taskDone) {
        console.log("Incomplete")
    }
}
console.log("Completed - You're a champ")