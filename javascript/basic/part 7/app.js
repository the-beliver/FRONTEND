
//     this keyword

// const student = {
//     name:"tom",
//     age:20,
//     math:85,
//     eng:90,
//     phy:85,
//     collage:"pbcoe",
//     study:"cse",

//     // getavg() {
//     //     // console.log(this);
//     //     let avg = (this.math + this.eng + this.phy)/3;
//     //     console.log(avg);
//     // }
// }

//   function getavg() {
//         console.log(this);
        
//     }


//      try and catch

// console.log("hello there!");
// console.log("collage infomation");
// let a = 5;
// try{
//     console.log(a);
// }catch{
//     console.log("value a is not availble");
// }
// console.log("statement done");

//     arrow function 

// const sum = (a,b)=>{
//     console.log(a+b);
// }

// sum(2,1);
//     or
// const mul = (a,b)=>( a+b );

//  settimeout function

// console.log("hi there");

// setTimeout(()=>{
//     console.log("setTimeout is working");
// },4000);

//    set interval

// console.log("hii there");
// let id = setInterval(()=>{
//     console.log("setInteval is working");
// },2000);


//  arrow function in the object

// const student = {
//     name:"sahil",
//     age:18,
//     collage:"pbcoe",
//     getinfo:function(){
//         console.log(this);  // that function this is lexical so is student is this 
//     },
//     getinfo1:()=>{
//         console.log(this);  // that arrow-function this is parent scope is this is window scope
//                             // in arrow function parent scope is this function
//     }
// }



const student = {
    name:"sahil",
    age:18,
    collage:"pbcoe",
    getinfo2:function(){
       setTimeout(function(){    // it's normal function is used to call the lexical so thats why it's called window function     
            console.log(this);
       },2000);
    },
    getinfo3:function(){
        setTimeout(()=>{        // this arrow function is call the parent's scope so thats why is calling the student object as the ".this"
            console.log(this);
        },2000);
    }
}

