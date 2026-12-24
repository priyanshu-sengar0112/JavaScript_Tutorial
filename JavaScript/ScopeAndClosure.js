  // Scope and Closure , Higher order function(HOF)   In JavaScript 

 // Global scope--> Accessible to everyone
 // Functional Scope --> Accessible only to that function
 // Block level scope --> Accessible only to that block.
// All above scope are valid only for let and const
// but in var give respect to global and functional scope only, doesnot give respect to block level scope



  // Closure --> A function that remebers variables from its outer scope even after the outer function has finished executing.

// function createCounter(){
//        let count=0;
//        function increment(){
//               count++;
//               return count;       
//        } 
//        return increment;            
// }

// const counter=createCounter();
// console.log(counter());      // output is 1
// console.log(counter());      // output is 2
// console.log(counter());      // output is 3
// console.log(counter());      // output is 4



// Online banking system


// let user={
//     balance:500,     // closure help to not give direct access to balance       
//     deposit: function(amount){
//            if(typeof amount==="number" && amount>=0){
//                     this.balance+=amount;
//                     return this.balance;
//            }         
//     },
//     withdraw: function(amount){
//           if(typeof amount==="number" && amount>0 && this.balance>=amount){
//                     this.balance-=amount;
//                     return this.balance;
//           }
//     },
//     getBalance: function(){
//           return this.balance;             
//     }
// };

// console.log(user.deposit(200));
// console.log(user.withdraw(100));
// console.log(user.getBalance());

// but user direct access kr skta hai balance ko 
// if let balance mein global leta hu still user can access

// but i want method ko access (function) kre
// user ko balance ka direct access n mile  means balance ko private bnao


// function createBankAccount(){

//     let balance=500;     // balance variable ko private bna diya
//        // internally balance ko mei yha change kr skta hu but bhar nhi

//     const user={   
//     deposit: function(amount){
//            if(typeof amount==="number" && amount>=0){
//                     balance+=amount;
//                     return balance;
//            }         
//     },
//     withdraw: function(amount){
//           if(typeof amount==="number" && amount>0 && balance>=amount){
//                     balance-=amount;
//                     return balance;
//           }
//     },
//     getBalance: function(){
//           return balance;          
//     }
// };
// return user;
                    
// }

// const customer=createBankAccount();
// console.log(customer.deposit(200));

// ab balance ko direct access nhi kr skta, means bahar nhi balance ko change kr skte
// only function{deposit,withdraw,getBalance} ko hi access kr skte hai
 


// High Order Function(HOF)


// function double(){
// //        function execute(){
// //             console.log("Hello Priyanshu Sir Ji");        
// //        }
// //        return execute;    


//        return function execute(){
//             console.log("Hello Priyanshu Sir Ji");        
//        }
           
// }
// const n=double();
// n();



// function double(value){
//        return function execute(num){
//             return num*value;        
//        }             
// }

// const n=double(20);
// console.log(n);  //--> [Function: execute]
// console.log(n(5));   // --> output is 100.

// const n=double(20)(5);
// console.log(n); 