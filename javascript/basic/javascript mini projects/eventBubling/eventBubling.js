let div = document.querySelector("div");
let ul = document.querySelector("ul");
let lis = document.querySelectorAll("li");

div.addEventListener("click",function(){
    console.log("div was activated");

});

ul.addEventListener("click",function(event){
    event.stopPropagation();
    console.log("ul was activated");

});

for(li of lis){
li.addEventListener("click",function(event){
    event.stopPropagation();
    console.log("list was activated");

});
}