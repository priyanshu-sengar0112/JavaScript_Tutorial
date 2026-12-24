// Function --> It is reusable code to perform specific tasks.

// function greeting(){
//       console.log("Hello Priyanshu Sengar");
//       return 8;
// };
// greeting();
// console.log(greeting());


// function addNumber(num1,num2,num3=0){    //Parameter   , default value last value ko diya jata not first 
//              const sum=num1+num2+num3;
//              console.log(sum);
// }
// addNumber(4,8);  // Argument
// addNumber(2,4,8);


// REST operator  -->  all parameters ko array mein daal deta hai 

// function add(...num){
//      console.log(num);   // array created 
//      let sum=0;
//      for(let n of num){
//            sum+=n;         
//      }
//      console.log(sum);
// }
// add(2,4);
// add(2,4,8); 
// add(1,2,4,8,12);
 

//  Difference between REST and SPREAD OPERATOR

 // REST Operator

// const arr=[10,20,30,40,50];
// const [first,second,...num]=arr;
// console.log(first,second,num);
                // output is ->  10 20 [ 30, 40, 50 ]

// Spread Operator  --> merge array

// const arr1=[10,20,30,40,50];
// const arr2=[60,70,80];
// const ans=[...arr1,...arr2];
// console.log(ans);    
                 // output is ->  [10,20,30,40,50,60,70,80]



// function expression:-> we can store function into variable

//  const addNumber=function(num1,num2){
//         return num1+num2;            
//  }
//  console.log(addNumber(4,8));



// Arrow function -> (shortest way to declare function)

//  const addNumber = (num1,num2)=>{
//       return num1+num2;
// }
// console.log(addNumber(3,4));

// if only need to return then no need of {} bracket we can also write like below
// const addNumber = (num1,num2) => num1+num2;
// console.log(addNumber(3,4));

// eg. is sorting the array 
// const arr=[8,4,9,7,5,2];
// arr.sort((a,b) => a-b);
// console.log(arr);


// const squareNumber = num => num*num;   // if only have one(single) parameter here then no need of using () bracket.
// console.log(squareNumber(4));


// const greeting = () => {
//        const user = {
//             name:"Priyanshu",
//             age:19        
//        }  
//        return user;           
// };
// console.log(greeting()); 

// short version of above code
// const greeting = () => ({name: "Priyanshu", age: 19});
// console.log(greeting());



// IIFE (Immediately Invoked Function)

// (function greeting(){
//        console.log("Hello Priyanshu sir Ji");             
// })();


// (()=>{
//     console.log("Hello Ji");                 
// })();


                    // CALLBACK FUNCTION

// Callback function in js is a function passed as an argument to another function.

function greet(){
      console.log("Hello Ji , Kaise ho aap");              
};
function dance(){
       console.log("I am dancing");
}

function meet(Callback){
       console.log("I am good , What about you");
      //  dance();    //hardcode(Reusable)
       Callback();   
       console.log("I have finished meeting");     
}
// meet(greet());  // --> 1st greet function execute then meet function

// meet(greet);    //callback refernce
// meet(dance);        // callback refernce

 

  // E.g of Callback function

  // blinkit merge

  function blinkitOrderPlaced(){
       console.log("We have started Packing your Order");
  }

  function zomatoOrderPlaced(){
    console.log("We have started preparing your food");
  }

  function payment(amount,callback){
    console.log(`${amount} payment has initilized`);
    console.log("Payment is received");
    callback();
  }
  // payment(500,zomatoOrderPlaced);
  payment(200,blinkitOrderPlaced);
   