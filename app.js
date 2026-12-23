// function hello() {
//     console.log("hello");
// }
// setTimeout(hello,4000); //timout 2s=2000ms

// setTimeout(()=> {
//     console.log("hello");
// },4000);

// function sum(a, b){
//     console.log(a+b);
// }
// function calculator(a, b,sumCallback) {
//     sumCallback(a,b);
// }
//  calculator(1,2,(a,b)=> {
//     console.log(a+b);
//  });
// // calculator(1,2,sum)
// // nesting
// for (let i=0;i<5;i++) {
//     let str = '';
//     for(let j=0; j<5;j++) {
//         str = str + j;
//     }
//     console.log(i,str);
// }


// function asyncFunc1(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(() => {
//             console.log("somedata1");
//             resolve("success")
//         },3000);
//     });
// }
// function asyncFunc2(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(() => {
//             console.log("somedata2");
//             resolve("success")
//         },3000);
//     });
// }

// console.log("fetchingdata1...");
// let p1 = asyncFunc1();
// p1.then((res) => {
//   console.log(res);
// });

// console.log("fetchingdata2...");
// let p2 = asyncFunc2();
// p2.then((res) => { // Changed p1 to p2
//   console.log(res);
// });
// console.log("fetchingdata1...")
// asyncFunc1().then((res)=>{
//     console.log("fetchingdata2...")
//     asyncFunc2().then((res)=>{});
// });

// const getPromise = () => {
//     return new Promise((resolve,reject)=> {
//         console.log("i am a promise")
//         // resolve(123)
//         reject("error");
// });
// }

// let promise = getPromise();
// promise.then((res) => {
//     console.log("promise fulfilled",res);
// });

// promise.catch((err)=> {
//     console.log("rejected",err);
// });
// function getData(dataId,getNextData) {
//     return new Promise((resolve,reject) => {
//     setTimeout(()=> {
//         console.log("data",dataId);
//         resolve("success")
//         // reject("error")
//         if (getNextData){
//             getNextData()
//         }
//     }, 5000);
// });
// }
// function getData(dataId,getNextData) {
//      setTimeout(()=> {
//          console.log("data",dataId);
//         if (getNextData){
//              getNextData()
//         }
//      }, 2000);
//  }

// callback hell
//  getData(1, () => {
//      getData(2, ()=> {
//          getData(3, ()=> {
//              getData(4)
//          });
//      });
// });
// function getData(dataId) {
//     return new Promise((resolve,reject) => {
//     setTimeout(()=> {
//         console.log("data",dataId);
//         resolve("success")
//         // reject("error")
//     }, 2000);
// });
// }
// // promise chaining
// console.log("getting data1....")
// getData(1)
//  .then((res)=>{
//     console.log("getting data1....")
//     return getData(2);
//  })
//  .then((res)=>{
//     console.log("getting data1....")
//     return getData(3);
//  })
//  .then((res)=>{
//     console.log(res);
//  });
 
async function hello(){
   console.log("hello");
 }

function api() {
  return new Promise((resolve, reject)=>{
    setTimeout(() => {
    console.log("weater data")
    resolve("success")
    },2000);
  });
}

async function getWeatherData(){
  await api();
}


function getData(dataId) {
    return new Promise((resolve,reject) => {
      setTimeout(()=> {
        console.log("data",dataId);
        resolve("success")
        // reject("error")
    }, 2000);
});
}

// Async await
async function getAllData(){
  console.log("getting data1...")
  await getData(1);
  console.log("getting data2...")
  await getData(2);
  console.log("getting data3...")
  await getData(3);
}
// IIFE immediately Invoked Function Expression
(async function getAllData(){
  console.log("getting data1...")
  await getData(1);
  console.log("getting data2...")
  await getData(2);
  console.log("getting data3...")
  await getData(3);
})();



