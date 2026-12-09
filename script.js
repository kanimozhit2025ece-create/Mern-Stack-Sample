//  console.log("Hello World");
//  var a;
//  a=10;
//  var a="Kani"; // var -redeclaration,reinitialization
//  console.log(a);
//  let b;// let - reinitialization
//  b=20;
 
//  console.log(b);
 
//  const c=30;
//  console.log(c);

// var a=10;
// var b="10";
// console.log(a!=b);
// console.log(a!==b);


// var mark=10;
// var name='kani';
// var present= true;
// var bigInt =123456789n;
// var sym=Symbol('h1');
// var a;
// var b=null;

// console.log(typeof mark);
// console.log(typeof name);
// console.log(typeof present);
// console.log(typeof bigInt);
// console.log(typeof sym);
// console.log(typeof a);
// console.log(typeof b);

// //Non - Primitive
// var arr=[1,2,3,4];
// console.log(arr);
// console.log(typeof arr);// object key-value pair
// var obj={
//     name:"kani",
//     dept:"ECE"
// }
// console.log(obj);
// console.log(typeof obj);

//Conditional Statements
// var -global scope let, const+ block scope 
// var flag=false;

// if(flag){
//      var a=10;
//     console.log("if Condition");
// }
// console.log(a);

// String Literals 
// var num=11;
// if(num%2===0){
//     console.log(num+"is a Even Number");
// }
// else {
//     console.log(`${num} is a Odd Number`);
// }

// var mark=79;
// if(mark>=90)

// {
//     console.log("O Garde");
// }
// else if(mark>=70)
// {
//     console.log("A Garde");
// }
// else  if(mark>=50)
// {
//     console.log("B Garde");
// }
// else if(mark>=35)
// {
//     console.log("Pass");
// }
// else{
//      console.log("Fail");
// }
// // Arrow fuction 
// let add=(a, b)=>{
//     console.log(a+b);
// }
// add(10,20);
// var sub=()=>{
//     console.log(10-20)
// }
// sub();
 
// var day=5;
// switch(day){
//     case 1:console.log("Sunday");
//     break;
//     case 2:console.log("Monday");
//     break;
//     case 3:console.log("Tuesday");
//     break;
//     case 4:console.log("Wednesday");
//     break;
//     case 5:console.log("Thursday");
//     break;
//     case 6:console.log("Friday");
//     break;
//     case 1:console.log("Saturday");
//     break;
//     default:{
//         console.log("Invalid Input");
//     }
// }

//Array Methods 
// var arr=[1,2,3,4,5]
// var arr1=arr.map((n)=>n*2);
// console.log(arr);
// console.log(arr1);

// var even=arr.filter((n)=>n%2===0)
// console.log(even);

// var sum=arr.reduce((total,n)=>total+n,0);
// console.log(sum);

// var evenSum=arr.filter((n)=>n%2===0)
//                .reduce((total,n)=>total+n,0);
// console.log(evenSum);

// var evenTotal=arr.map((ele)=>ele*2)
//                  .filter((ele)=>ele%2===0)
//                  .reduce((tot,ele)=>tot+ele,0);
// console.log(evenTotal);


// var arr=[1,2];

// var newArr=[...arr,3,4,5];
// console.log(newArr);


// var std=[{name:"kani",mark:98},
//          {name:'priya',mark:99}];
// var newStd=[...std,{name:"dhana",mark:89}]
// console.log(newStd);

// Destructuring Operator 
// var [m1,m2,m3,m4,m5]=[91,92,93,94,95];

// console.log(m1);
// console.log(m2);
// console.log(m3);
// console.log(m4);
// console.log(m5);

// var {name1,email, mobile, mark,present}={name1:"kani",
//              email:"kanimozhitsn@gmail.com",
//              mobile:8870167563,
//              mark:97,
//              present:true}
// console.log(name1);
// console.log(email);
// console.log(mobile);
// console.log(mark);
// console.log(present);

//Loop

// var arr=[1,2,3,4,5];

// for(let ind in arr){
//     console.log(ind);
// }

// for(let val of arr){
//     console.log(val);
// }

// var obj={name1:"kani",
//              email:"kanimozhitsn@gmail.com",
//              mobile:8870167563,
//              mark:97,
//              present:true}
// for(let key in obj){
//      console.log(key +" : "+obj[key]);
// }

//Call back Fuction

// const result=(message)=>{
//    console.log(message);
// }

// const add=(a,b,result)=>{
//      result(a+b);

// }
// add(10,20,result);

//sync -line by line execution
//async - 
//promises - fetch data from API 
//SetTimeout

// const promise= new Promise((reject,resolve)=>{
//     setTimeout(()=>{
//         var success=false;
//     if(success){
//         return resolve("API Works");

//     }
//     else{
//           return reject("Fetch Failed");
//     }
//    },5000)
// })


// setTimeout(()=>{
//     console.log("Hello Everyone!!!");
// },5000)
// promise.then((message)=>console.log(message))
//        .catch((err)=>console.log(err));


// const getdata=()=>{
//     return  fetch("https://jsonplaceholder.typicode.com/posts");
// };

// getdata().then((res)=>res.json())
//        .then((data)=> console.log(data))
//        .catch((err)=>console.log(err));


const getdata=async()=>{
   setTimeout(async()=>{
    try{
    const res=await  fetch("https://jsonplaceholder.typicode.com/posts");
    const data=await res.json();
    console.log(data);
   }
   catch(err){
      console.log(err);

   }
},5000);

};
getdata()

