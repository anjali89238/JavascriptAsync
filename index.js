// setTimeout(()=>{
// console.log("hello anjali")
// console.log("how're you")
// }, 3000)

// setInterval(()=>{
//     console.log("welcome")
// },2000)

// 1. API calling using AJAX
// ======================Important notes=============

// its important to use onreadystatechange function or onload to check if response is received or it is done.
// onreadystatechange listen for state changes in the request.
// without using it we will get an error. the code runs before request finished.
// (this.responseText) is a string.
// So you must manually parse the string using JSON.parse() to convert it into a JavaScript object.


// const reqUrl="https://restcountries.com/v3.1/name/india"
// const xhr=new XMLHttpRequest();
// xhr.open('GET',reqUrl)
// xhr.send();
// console.log(xhr.readyState);
// xhr.onreadystatechange=function(){
//     console.log(xhr.readyState)
//     if(xhr.readyState==4){
//         const data=JSON.parse(this.responseText)
//         console.log(data[0].name.common)
//         console.log(data)
//     }
// }

//================== promises==============================
// eg:1
// const newPromises=new Promise(function(resolve, reject){
//     setTimeout(function(){
//         console.log("async is completed")
//     resolve();

//     },3000)
// })
// newPromises.then(function(){
//     console.log("promise is resolved");
// })


// eg:2
// new Promise(function(resolve, reject){
//     setTimeout(function(){
//         console.log("async task is completed")
//         resolve({name:"anjali",age:22});
//     },2000)
// }).then(function(data){
//     console.log(data.name);
// })

// eg:3

// new Promise(function(resolve, reject){
//     setTimeout(function(){
//         let error=false;
//         if(!error){
//           console.log("async task 3 is completed")
//         resolve({name:"anjali",age:22});
//         }
//         else{
//             reject('error: Something went wrong');
//         }
        
//     },2000)
// }).then(function(data){
//     console.log(data);
//     return data.age;
// }).then(function(name){
//     console.log(name)
//     console.log("resolved successfuly")
// }).catch(function(error){
//     console.log(error)
// }).finally(()=>{
//     console.log("either resolved or ejected")
// })

// eg:4  handle promises using async and await-----------

// const newPromise = new Promise(function(resolve,reject){
//     setTimeout(function(){
//        let error=true;
//         if(!error){
//           console.log("async task 4 is completed")
//         resolve({name:"anjali",age:22});
//         }
//         else{
//             reject('error: Something went wrong');
//         }
//     },2000)
// })
 
// async function handlenewPromise() {
//  try{
//          const response = await newPromise
//          console.log(response)
//  }
//  catch(error){
//         console.log(error)

//  }
    
// }

// handlenewPromise();


// fetching data using async and await 
// =================key notes=====
// fetch() returns a Response object, not the actual data.
// The data is inside the body of the response — which is a stream, not a plain string.
// So you can’t use JSON.parse() directly on the response.

// .json():
// Reads the response body.
// Converts it from a JSON-formatted stream into a usable JavaScript object.
// Returns a Promise, which you await.

// async function getAllCountry(){
// try{
//       let response= await fetch("https://restcountries.com/v3.1/name/india")
//       let  data= await response.json()
//       console.log(data)
//       console.log(data[1].name.common)

// } 
// catch(error){
//     console.log(error)
// }

// }
// getAllCountry();

// fetching Data using then and catch
// fetch("https://restcountries.com/v3.1/name/india")
// .then((response)=>{
//       return  response.json()
// }).then(function(data){
//     console.log(data)

// }).catch(function(error){
//     console.log(error)
// })

function x(){
   
    for(let i=1;i<=10;i++){
        setTimeout(()=>{
     console.log(i)
        },i*1000)
    }
    console.log("learn")
}
x()

