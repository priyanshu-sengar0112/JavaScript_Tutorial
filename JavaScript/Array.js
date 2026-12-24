// Array

// let arr=[10,30,"priyanshu",40,true];
// console.log(arr);
// console.log(arr[1]);
// arr[1]=90;
// console.log(arr);

// // push
// arr.push(200);
// console.log(arr);
// arr.push(48,24);
// console.log(arr);

// // pop
// arr.pop();
// console.log(arr);

// //// unshift() --> insert from starting
// arr.unshift(20);
// console.log(arr);

//// shift()  --> delete from starting
// arr.shift();
// console.log(arr);


// // Iterate element in Array
// let arr=[10,30,"Priyanshu",90];
// for(let i=0;i<arr.length;i++){
//      console.log(arr[i]);               
// }

// for(let num of arr){
//     console.log(num);                
// }


// // Array is object --> Mutable(can be change)   , copy by reference
// let arr=[10,29,38,56];
// let arr2=arr;
// arr2.push(30);
// console.log(arr);

// // slice 
// const arr=[23,56,67,92,87,62];
// arr[2]=30;   // change ho jayegi value
// console.log(arr);

// console.log(arr.slice(2,4)); // where 4 is not included
// console.log(arr);
// // output of above is 
// // [ 67, 92 ]
// // [ 23, 56, 67, 92, 87, 62 ]

// // splice 
// console.log(arr.splice(2,3));     // where 3 element is trim from index 2
// console.log(arr);                // original array mei change aya hai
// console.log(arr.splice(1,3,"priyanshu",19));
// console.log(arr);

// // output of above is
// [ 67, 92, 87 ]
// [ 23, 56, 62 ]        // original array is changed
// [ 56, 62 ]
// [ 23, 'priyanshu', 19 ]


 
// const arr=[10,30,60];
// const arr2=["priyanshu",19,true];
// arr.push(arr2);
// console.log(arr);
// const arr3=arr.concat(arr2);
// console.log(arr3);

// // spread operator --> to create copies or merge array
// const arr3=[...arr,...arr2];
// console.log(arr3);

// // .join(separator)
// const names=["Alice","Bob","Charlie"];
// console.log(names.toString());
// console.log(names.join("-"));

// console.log(names.indexOf("Bob"));
 

// SORTING

// const names=["Alice","Rohit","Bob","Mohit","Charlie"];
// names.sort();
// console.log(names);  // sort in ascending order according to characters and their ASCII Values
// names.reverse();
// console.log(names);  // after sort and then reverse it sorted in descending order 


// const arr=["101","90","80","32","91"];
// // arr.sort();   // sort according to their characters and ASCII values
// // console.log(arr);      // here is output [ '101', '32', '80', '90', '91' ]

// arr.sort((a,b)=>a-b);     //output is [ '32', '80', '90', '91', '101' ]
// console.log(arr);



//  Flattering Nested Array

const arr=[10,30,50,[40,90,[60,19,99],11],80];
// console.log(arr[3][2][1]);   //19
const a=arr.flat(2);      // flat means don't see array inside array ,2 decide label
// const a=arr.flat(Infinity);    // infinity means flat all inside array

console.log(a);