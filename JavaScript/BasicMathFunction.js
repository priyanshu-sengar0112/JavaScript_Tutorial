//  // number
//  let a=10;
//  let b=345.68943;
//  console.log(b.toFixed(2));   //typeof toFixed is string

// //  console.log(b.toPrecision(5));

//  console.log(typeof b.toPrecision(5));   //typeof toPrecision is string

// console.log(typeof b. toExponential(4));  // typeof toExponential is string


// let a=new Number(20);
// console.log(a);
// console.log(typeof a);


// math function, ceil, floor, random
// console.log(Math.abs(-4));  // absolute value
// console.log(Math.ceil(2.3));  // upper value
// console.log(Math.floor(2.3));  //lower value

//Math.random generate random value between [0,1)  where 0 is included and 1 is not included
// console.log(Math.random());


// Satebaaji game (0-9):
// console.log(Math.floor(Math.random()*10));

// //(1-10):
// console.log(Math.floor(Math.random()*10)+1);

// // (1-6):
// console.log(Math.floor(Math.random()*6)+1);

// formula --> Math.floor(Math.random()*totalNumberOfOutcomes)+shift

// // (15-25)
// console.log(Math.floor(Math.random()*11)+15);


// Formula is Math.floor(Math.random*(max-min+1)+min);

// OTP Generate: (1000-9999)
console.log(Math.floor(Math.random()*(9999-1000+1))+1000);