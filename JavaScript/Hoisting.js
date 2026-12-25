               // Hoisting In JavaScript

//  // Execution Context
//  // 1.Memory Allocation 
//  // a= undefined
//  // b= undefined
//  // addNumber= {fnCode}
//  // sumResult1=undefined
//  // sumResult2=undefined

//  // 2. Execution Phase

//  console.log(a);    //--> output is undefined  --> Memory allocation a=undefined
//  var a=20;
//  var b=30;
//  console.log(a);    //--> output is 20    --> Execution phase a=20

//    var sumResult1=addNumber(a,b);
//    console.log(sumResult1);     //--> output is 50 
 
//  function addNumber(num1,num2){
//         var sum=num1 + num2;
//         return sum;            
//  }
 
//  var sumResult2=addNumber(4,8);
// //  console.log(sumResult1,sumResult2);




// let const

// Memory Allocation
// a=<uninitialized>  (Temporal dead Zone) --> memory to allocate hui but vo abhi unintialized hai mtlb bina value diye hue access nhi kr skte hai.
// same with const b=<unitialized>  (Temporal Dead Zone) 
 // addNumber={fnCode}
// Execution phase
// let a=20
// const b=40

// console.log(a);  --> Reference error : cannot acces 'a' before initialization.

let a=20;
const b=40;

const addNumber=function(num1,num2){
       const sum = num1 + num2;
       return sum;
}
const result=addNumber(a,b);
console.log(result);
 


             

