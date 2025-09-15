
//     ******* onclick property and onmouseenter property ********
// let btns = document.querySelectorAll("button");

// for(btn of btns){
//     // onclick propery
//     btn.onclick = saymyname;
//     // onmouseenter property
//     btn.onmouseenter = myname;
// }

// function saymyname(){
//     console.log("the button are clicked");
// }

// function myname(){
//     console.log("the mouse is enter the button");
// }



//     ****** addeventlistener property ********
//  let btns = document.querySelectorAll("button");

// for(btn of btns){
   
//    btn.addEventListener("click",saymyname);
//    btn.addEventListener("click",myname);
//    btn.addEventListener("dblclick",function(){
//     console.log("you double clicked the btn");
//    });
// }

// function saymyname(){
//     alert("the button are clicked");
// }

// function myname(){
//     alert("the mouse is enter the button");
// }


//      ******event listener of para and div *******

// let para = document.querySelector("p");
// let box = document.querySelector("div");

// para.addEventListener("click",function (){
//     console.log("the parah are clicked");
// });


// box.addEventListener("mouseenter",function (){
//     console.log("the mouse enter the box");
// });


//      ******* this keyword in the eventListener *******

// let h1 = document.querySelector("h1");
// let btn = document.querySelector("button");
// let para = document.querySelector("p");
// let div = document.querySelector("div");
// let h3 = document.querySelector("h3");

// function changeColor(){
//     console.dir(this.innertext);
//     this.style.backgroundColor="blue";
// }

// h1.addEventListener("click",changeColor);
// btn.addEventListener("click",changeColor);
// para.addEventListener("click",changeColor);
// div.addEventListener("click",changeColor);
// h3.addEventListener("click",changeColor);



//      ***** keyboard event ******
//      ** for the click and double click event **
// let btn = document.querySelector("button");
// //          for the single clicked
// btn.addEventListener("dblclick",function(event){
//     console.log(event);
//     console.log("button clicked");
// })

// //        for the double clicked 
// btn.addEventListener("dblclick",function(event){
//     console.log(event);
//     console.log("button clicked");
// })

//          ** for the keydown and keyup event **

// let inp = document.querySelector("input");

// inp.addEventListener("keydown",function(event){
//     console.log(event);
//     console.log("the key are clicked");

// })
// inp.addEventListener("keyup",function(event){
//     console.log(event);
//     console.log("the key are clicked");
    
// })

//      ** the key game **

// inp.addEventListener("keydown",function(event){
//     console.log("code:",event.code);  // u and l and r and d
//     if(event.code =="ArrowUp"){
//         console.log("the upword are pushed");
//     }else  if(event.code == "ArrowLeft"){
//         console.log("the leftword are pushed");
//     }else  if(event.code == "ArrowRight"){
//         console.log("the rightword are pushed");
//     }else  if(event.code == "ArrowDown"){
//         console.log("the downword are pushed");
//     }

// })

// let form = document.querySelector("form");

// form.addEventListener("submit",function(event){
//     event.preventDefault();
//     alert("the form are submitted");

// })


//     **** extracting form data ****

// let form = document.querySelector("form");

// form.addEventListener("submit",function(event){
//     event.preventDefault();
   
//     console.log(this.elements[0].value);
//     console.log(this.elements[1].value);

//     let inp = document.querySelector("#user");
//     let pass = document.querySelector("#password");
//     console.log(inp.value);
//     console.log(pass.value);
//     alert("the form are submitted");
// })


//      ******* change event and input event ********
//      ** change event **
// let inp = document.querySelector("#user");

// inp.addEventListener("change",function(){
   
//     console.log("input change");
//     console.log("final value=",inp.value);
//     alert("the form are submitted");
// })
//      ** input event **
// let inp = document.querySelector("#user");

// inp.addEventListener("input",function(){
   
//     console.log("input change");
//     console.log("final value=",inp.value);
    
// })

//      ** input exercise **

let h1 = document.querySelector("h1");
let inp = document.querySelector("input");

 inp.addEventListener("input",function(){
    console.log("input change");
    console.log("final value=",inp.value);

    h1.innerText = inp.value;
})
