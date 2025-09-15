//      ******* callback hell *******
// let h1 = document.querySelector("h1");

// function changeColor(color, delay,nextchangecolor){
//     setTimeout(()=>{
//         h1.style.color=color;
//        if(nextchangecolor) nextchangecolor();
//     },delay);
// }

// changeColor("red",1000,()=>{
//     changeColor("yellow",1000,()=>{
//         changeColor("blue",1000,()=>{
//             changeColor("green",1000);
//         });
//     });
// });


//      ******** setting up for the promises ********

// function savetoDb(data,success,failure){
//     let internetSpeed = Math.floor(Math.random() * 10) + 1;
//     if(internetSpeed > 4){
//         success();
//     }else{
//         failure();
//     }
// }


// savetoDb("apna collage",
//     ()=>{
//     console.log("success1: the data was saved successfully");
//    savetoDb("hello world",()=>{
//         console.log("success2: the data hellow world saved successfully");
//         savetoDb("letter",()=>{
//             console.log("success3:the data saved successfully");
//         },
//         ()=>{
//             console.log("failure3: the data was not saved");
//         })
//    },
// ()=>{
//     console.log("failure2: the was not saved");
// });
// },
// ()=>{
//     console.log(" failure:the data was not saved");
// })



//      ****** Refactoring with the promisses ******

// function savetoDb(data){
//    return new Promise((resolve, reject) =>  {
//      let internetSpeed = Math.floor(Math.random() * 10) + 1;
//     if(internetSpeed > 4){
//         resolve("daa saved");
//     }else{
//         reject("data saved");
//     }
//    });
// } 

//  

// let request = savetoDb("apana collage");
// request.then(()=>{     //  catches the resolve that success the code 
//     console.log("promisted was resolved");  
// })
// .catch(()=>{      // catch is get rejected mean failure
//     console.log("promise was rejected");
// })


//    OR  another method for above code

// savetoDb("apna collage")
//  .then(()=>{
//     console.log("promise was resolved");
//  })
//  .catch(()=>{
//     console.log("promise was rejected");
//  })


//      **** chaining of then and catch ****
//  function savetoDb(data){
//    return new Promise((resolve, reject) =>  {
//      let internetSpeed = Math.floor(Math.random() * 10) + 1;
//     if(internetSpeed > 4){
//         resolve("data saved");
//     }else{
//         reject("failure: weak connection");
//     }
//    });
// } 

// savetoDb("apna collage")
//  .then(()=>{
//     console.log("data1: saved");
//     savetoDb("shardha").then(()=>{
//         console.log("data2: saved");
//     })
//  })
//  .catch(()=>{
//     console.log("promise was rejected");
//  })

//      OR then and catch chaining

// savetoDb("apna collage")
//  .then(() => {
//     console.log("data1: saved");
//     return savetoDb("shradha");
//  })
//  .then(() => {
//     console.log("data2: saved");
//     return savetoDb("Aman");
//  })
//  .then(()=>{
//     console.log("data3: saved");
//  })
//  .catch(()=>{
//     console.log("promise was failured");
//  })


 //    ******  Result and Error  ******

//  function savetoDb(data){
//    return new Promise((resolve, reject) =>  {
//      let internetSpeed = Math.floor(Math.random() * 10) + 1;
//     if(internetSpeed > 4){
//         resolve("data saved");
//     }else{
//         reject("failure weak connection");
//     }
//    });
// } 


// savetoDb("apna collage")
//  .then((result) => {
//     console.log("data1: saved");
//     console.log("result of promises:", result);
//     return savetoDb("shradha");
//  })
//  .then((result) => {
//     console.log("data2: saved");
//     console.log("result of promises:", result);
//     return savetoDb("Aman");
//  })
//  .then((result)=>{
//     console.log("data3: saved");
//     console.log("result of promises:", result);
//  })
//  .catch((error)=>{
//     console.log("promise was failured");
//     console.log("error of promises:", error);
//  });


//      ****** Restoring the old code ******

let h1 = document.querySelector("h1");

function changeColor(color, delay){
   return new Promise((resolve,reject)=>{
     setTimeout(()=>{
        h1.style.color=color;
        resolve("the color is change");
    },delay);

   })
}

changeColor("red",1000)
 .then(()=>{
    console.log("red changed");
    return changeColor("purple",1000);
 })
 .then(()=>{
    console.log("purple changed");
    return changeColor("orange",1000);
 })
 .then(()=>{
    console.log("orange changed");
 })
 

//      **** old method ****
// changeColor("red",1000,()=>{
//     changeColor("yellow",1000,()=>{
//         changeColor("blue",1000,()=>{
//             changeColor("green",1000);
//         });
//     });
// });