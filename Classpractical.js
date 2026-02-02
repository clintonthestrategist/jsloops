let a = 5, b = 27, age = 55;

if (age < 18) {
    console.log("You're too young");

} else if (age >= 18 && age <= 40) {
    console.log("You're an adult");

} else {
    console.log("not accounted");
};

if (b < 10) {
    console.log("You're less than 10 years old");

} else if (b < 15) {
    console.log("You're more than 10 years but less than 15");

} else if (b <= 20) {
    console.log("Adult but a minor");

} else {
    console.log("Adult");
};

let clinton = 140;
let coach = 20;

if (clinton >= 50 && clinton <= 100) {
    console.log("Clinton is not up to 100 years but above 50 years");

} else if (clinton <50) {
    console.log("Clinton is less than 50 years");

} else {
    console.log ("Clinton is above 100 years");
};

if ((coach == 20) || (coach >= 20)) {
    console.log("Coach is not older than 20 years");

} else if (coach > 20 || coach < 50) {
    console.log("Coach is not up to 50 years");

} else {
    console.log("Coach is above 50 years");
    
};

if (!false) {
    console.log("This is not a coach");

};

