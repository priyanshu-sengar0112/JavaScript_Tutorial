// String --> Immutable -> can't change/modify string.

// const str1="Priyanshu";
// const str2='sengar';
// const str3=`Rajputana`;   // backtick is the modern and best way to represent string.
// console.log(str1,str2,str3);
// console.log(str1);
// console.log(str2);
// console.log(str3);


// const day=18;
// const str=`Strike is coming on ${day}`;
// console.log(str);


// const str=`Priyanshu`;
// console.log(str.length);
// console.log(str[0]);
// console.log(str.toUpperCase());
// console.log(str.toLowerCase());


// //find indexing of substring
// const str=`Never give up ver`;
// console.log(str.indexOf('ver'));
// console.log(str.lastIndexOf('ver'));
// console.log(str.includes('up'));
// console.log(str.includes('ber'));


// //slice
// const str=`Hello Coder Army Coder`;
// console.log(str.slice(2,7));   // 7 wala included nhi hoga
// console.log(str.slice(3));
// console.log(str.slice(-5,-2));
 

// // //substring  /  replace
//  const str=`Hello Coder Army Coder`;
//  console.log(str.substring(2,7));     // 7 wala included nhi hoga  
// console.log(str.replace("ode",'iam'));
// console.log(str.replaceAll("ode",'iam'));


// // // concatenation
// const a="priyanshu";
// const b="sengar";
// const c=a+" "+b;
// console.log(c);


// // // trim 
// const user="  priyanshu  Sengar   ";
// console.log(user.trim()); 
// console.log(user.trimStart());


// // split
const names="rohit, mohit,rohan,suraj";
console.log(names.split(","));