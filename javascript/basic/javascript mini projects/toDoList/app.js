let btn = document.querySelector("button");
let inp = document.querySelector("input");
let ul = document.querySelector("ul");

btn.addEventListener("click", function(){
    let iteam = document.createElement("li");
    iteam.innerText = inp.value;

    let delBtn = document.createElement("button");
    delBtn.innerText = "Delete";
    delBtn.classList.add("delete")
    iteam.appendChild(delBtn);

    ul.appendChild(iteam);
    inp.value = ""; 

});

ul.addEventListener("click",function(event){
    if(event.target.nodeName == "BUTTON"){
        let listiteam = event.target.parentElement;
        listiteam.remove();
        console.log("the iteam is deleted");
    }

});

//        ********* OR ********
// let delBtns = document.querySelectorAll(".delete");
// for(delBtn of delBtns){
//     delBtn.addEventListener("click",function(){
//         let par = this.parentElement;
//         par.remove();
//     });
// }
