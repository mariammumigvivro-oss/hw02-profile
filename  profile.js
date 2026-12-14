// profile.js - my profile card
const firstName = "Arthur King of the britans";
let age = 27;
let sessionsDone = 1;
const quest = "TO FIND THE HOLLY GRAIL!!!";
let knowsAboutSwolows = true;
// add  variables here
sessionsDone = sessionsDone + 1;
console.log(`Hi, I am ${firstName}.`);
console.log ( `Hi, I am ${ age } y old `);
console.log ( `My quest is ${quest} `);
console.log(`A king has to know about these things: ${ knowsAboutSwolows}`);
console.log(typeof firstName); // string
console.log(typeof age);       // number
console.log(typeof knowsAboutSwolows); // boolean
