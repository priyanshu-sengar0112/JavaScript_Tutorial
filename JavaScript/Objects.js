 // objects  --> key value pair
  
//  const user={
//       name: "Priyanshu",
//       age:19,
//       emailId: "priyanshu0112@gmail.com",
//       amount: 4000,
//  };

// CRUD operation : Create, read,update, delete.

//  console.log(user);
// console.log(user.name);
// console.log(user.name,user.age);

// Insert

// user.address="GZB";
// console.log(user);

// Update

// user.amount=4800;
// console.log(user);

// delete

// delete user.emailId;
// console.log(user);


// copy by Reference

// const user2=user;
// user2.age=20;
// console.log(user);

// only key access
// console.log(Object.keys(user));
// output stored in array
// [ 'name', 'age', 'emailId', 'amount' ]

// only value access
// console.log(Object.values(user));

// Access both keys and values
// console.log(Object.entries(user));

 
// loop in object
 
// --> key & values 
// for(let keys in user){
//       console.log(keys,user[keys]);
// }



// // DESTRUCTURING
// const{name,age}=user;
// console.log(name,age);     // output is-->  Priyanshu 19
 

// const arr=[10,20,30,40,50,60];
// const[first,second]=arr;
// console.log(first,second);      //10 20


// Recommended method 

// for(let keys of Object.keys(user)){
//       console.log(keys);
// }

// for(let values of Object.values(user)){
//       console.log(values);
// }

// for(let nums of Object.entries(user)){
//       console.log(nums);
// }
// output is 
// [ 'name', 'Priyanshu' ]
// [ 'age', 19 ]
// [ 'emailId', 'priyanshu0112@gmail.com' ]
// [ 'amount', 4000 ]



// Destructure of array
// for(let [keys,values] of Object.entries(user)){
//       console.log(keys,values);
// }

// output is
// name Priyanshu
// age 19
// emailId priyanshu0112@gmail.com
// amount 4000

 
  
//  const user={
//       name: "Priyanshu",
//       age:19,
//       emailId: "priyanshu0112@gmail.com",
//       amount: 4000,
//       greeting:function(){
//           console.log(`Hello Thakur ${this.name}`);    // "this" keyword reference to user instead to user.name
//           return 20;
//       }
//  };
// // user.greeting();
// const y=user.greeting();
// console.log(y);
 

// Nested object (Object inside another object)

const user1={
     name: "Priyanshu Thakur",
     Rollno: 21,
     amount:2800,
     address:{
          city:"Ghaziabad",
          state:"Uttar Pradesh",
     }
};
// console.log(user1);
// console.log(user1.address);
// console.log(user1.address.city);


//      SHALLOW COPY

// const user2={...user1};    
//   spread operator , --> we want to independent object in user3 (not in reference)
//      spread operator only 1 level(means primitive datatypes) walo ko separate krega lekin jo nested object(address)((means non - primitive types) unko same reference krega
//      mtlb address m koi change krenge user2.address= ..... then change ho jayega bcz of (copy of reference).

// user2.name="Mafia Priyanshu";
// console.log(user1);
// console.log(user2);


//     DEEP COPY    --> isme nested object bhi independent copy bn jayega 

// const user2=structuredClone(user1);
// user2.name="Mafia Priyanshu Thakur";
// user2.address.city="Hathras";  // nested m bhi change (independent copy)
// console.log(user2);   // independent copy with changes
// console.log(user1);    // no change in user1 object 



// In objects -> keys cans be String or symbol

//  const sym = Symbol("id");
// const user={
//      name: "Priyanshu Thakur",
//      Rollno: 21,
//      amount:2800,
//      0:"Mafia",     // key ->can be number , behind the scene it store as a string.
//      2: 8,
//      [sym]:"Hello Ji",    // notation of symbol as key

// }; 
//        // keys -> String || Symbol

// // console.log(user[2]);
// // console.log(user["0"]);
// console.log(user[sym]);  
 