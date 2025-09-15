//      ******* async function ******
// async function greet() {
//     // throw "some random error";
//     return "hello!";
// }

// greet()
//  .then((result)=>{
//     console.log("promise is resolved", result);

//  })
// .catch((error)=>{
//     console.log("promise get rejected", error)
// })

// //  ** async in arrow function **

// let demo = async ()=>{
//     console.log(5);
// }


//      ***** await keyword ******

// function getNUM(){
//     return new Promise((resolve, reject)=>{
//         setTimeout(()=>{
//             let num = Math.floor(Math.random()*10)+1;
//             console.log(num);
//             resolve();
//         },1000);
//     });
// }

//  async function demo() {
//    await getNUM();
//    await getNUM();
//    await getNUM();
//    await getNUM();
//     getNUM();

// }


//      *****  await in change color *****
//      *****  rejection handling ******

let h1 = document.querySelector("h1");

function changeColor(color, delay){
   return new Promise((resolve,reject)=>{
     setTimeout(()=>{
        let num = Math.floor(Math.random()*5)+1;
        if(num > 4){
            reject(" remaining color does not chnage");
        }

        h1.style.color=color;
        console.log(`color is changed to ${color}`);
        resolve("the color is change");
    },delay);

   })
}

async function change() {
    try{
    await changeColor("red",1000);
    await changeColor("orange",1000);
    await changeColor("purple",1000);
    await changeColor("blue",1000);

    } catch(error){
        console.log("error caught");
        console.log("promises is reject:", error);
    }

    let a = 5;
    console.log(a);

}
