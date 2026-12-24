 // forEach, Filter, Reducer, Map, Set

 // forEach--> To execute a function once for each element in the array. It's a modern alternative to a for loop.

//  const arr=[10,20,40,60,80];

//  arr.forEach((number,index,arr)=>{     // it take three argument simultaneously second,third are optional
//         console.log(number,index,arr);            
//  })

// let sum=0;
// arr.forEach((number)=>{
//      sum+=number;               
// })
// console.log(sum);


// filter  --> return new array if condition is true , no change in original array
// filter --> create a new array containing only the elements from the original array that meet a specific condition.

const arr=[10,20,30,40,50,60,80];
const newArr=arr.filter((number)=>number>30);
console.log(newArr);

// this = [10,20,30,40,50,60,80]

// arr.filtering ek custom method hai jo sirf arr pe hi kam krega

//  arr.filtering=function(compare){    // compare-> call back function 
//      const ans=[];              
//      for(let num of this){         // in object this = arr
//          if(compare(num)){
//                 ans.push(num);
//          }           
//      }
//      return ans;
// }
// const newArr=arr.filtering((num)=>num>30);   // (num)=>num>30  --> compare (call back)
// console.log(newArr);


// filtering method ko generalise banana hai to Array.prototype.arr.filtering on previous one
// const a=[20,48,59,39,10];
// const answer=a.filtering=((num)=>num>30);
// console.log(answer);

//output is [Function (anonymous)] 



// Map ->To create a new array by transforming every element from an original array.

// const arr=[10,20,30,40,50,60,80];

// const newArr=arr.map((num)=>num*2);
// console.log(newArr);


// Example of Real world use of filter and map

//  const products = [
//   // Electronics
//   { id: 1, name: "Laptop", category: "Electronics", price: 1200, inStock: true },
//   { id: 2, name: "Headphones", category: "Electronics", price: 200, inStock: true },
//   { id: 3, name: "Smartphone", category: "Electronics", price: 800, inStock: false },
//   { id: 4, name: "Monitor", category: "Electronics", price: 300, inStock: true },
//   { id: 5, name: "Keyboard", category: "Electronics", price: 75, inStock: true },

//   // Books
//   { id: 6, name: "The Hobbit", category: "Books", price: 25, inStock: true },
//   { id: 7, name: "A Brief History of Time", category: "Books", price: 30, inStock: true },
//   { id: 8, name: "Dune", category: "Books", price: 28, inStock: false },

//   // Appliances
//   { id: 9, name: "Coffee Maker", category: "Appliances", price: 150, inStock: false },
//   { id: 10, name: "Blender", category: "Appliances", price: 80, inStock: true },
//   { id: 11, name: "Toaster", category: "Appliances", price: 45, inStock: true },
//   { id: 12, name: "Microwave Oven", category: "Appliances", price: 220, inStock: true },

//   // Clothing
//   { id: 13, name: "T-Shirt", category: "Clothing", price: 20, inStock: true },
//   { id: 14, name: "Jeans", category: "Clothing", price: 60, inStock: false },
//   { id: 15, name: "Jacket", category: "Clothing", price: 110, inStock: true },

//   // Home Goods
//   { id: 16, name: "Desk Lamp", category: "Home Goods", price: 35, inStock: true },
//   { id: 17, name: "Scented Candle", category: "Home Goods", price: 15, inStock: true },
//   { id: 18, name: "Picture Frame", category: "Home Goods", price: 22, inStock: false },

//   // Groceries
//   { id: 19, name: "Organic Apples", category: "Groceries", price: 5, inStock: true },
//   { id: 20, name: "Artisan Bread", category: "Groceries", price: 8, inStock: true }
// ];


// chaining method

// const newProducts=products.filter((product)=>product.price>100).sort((a,b)=>b.price-a.price).map((product)=>({name:product.name, price:product.price}));             
// console.log(newProducts);



// const ans = products.map((product)=>({name:product.name, price:product.price}));
// console.log(ans);


// Reduce 
// accumulator = sum = 0;

// const totalPrice = products.reduce((accumulator,currentValue)=>{
//         if(currentValue.inStock)
//         return accumulator+currentValue.price;
//         else 
//         return accumulator;
// },0);
// console.log(totalPrice);




// Data Structure: SET --> ek type ka array hai jisme unique value contain hoti hai, not duplicate.
//  or A Set is a list that enforces uniqueness. It's a collection of items where duplicates are impossible.

// const arr=[10,20,30,10,20,10,10,40,60];
// const s1= new Set(arr);
// s1.add(80);
// console.log(s1);
// // output is  Set(6) { 10, 20, 30, 40, 60, 80 }

// console.log(s1.has(20));   // --> it tell if value is present in set or not.

// s1.delete(40);
// console.log(s1);

// console.log(s1.size);
// s1.clear();
// console.log(s1);
 

// Example of set in real world uses 

//  const email=["ro@gm","mo@gm","ha@gm","ro@gm"];

//  const uniqueEmail=[...new Set(email)];
//  console.log(uniqueEmail);

// const s1=new Set(email);
//  for(let num of  s1){
//     console.log(num);
//  }



    // MAP --> A Map is like an object, but its keys can be anything (not just strings). its key can also be object.
    
// const m1 = new Map([
//     ["Priyanshu", 8],
//     [4, "Priyanshu"],
//     [true, 11],
//     [[10,20,40], "Rajputana"]
     
// ]);

// m1.set({name: "Thakur",age: 20},true);

// console.log(m1);
  
// console.log(m1.has("Priyanshu"));   // --> it tells key is present or not.

// console.log(m1.get("Priyanshu"));   // -->  it provide corresponding value of key

// for(let [keys,values] of m1){
//     console.log(keys,values);
// }
 


 