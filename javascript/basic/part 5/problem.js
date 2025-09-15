let max = prompt("Enter your max number");
let random = Math.floor(Math.random() * max) + 1;

let guest = prompt("Enter the guest number");

while(true){
    if(guest == random){
        console.log(`You enter the correct value: ${random}`);
        break;
    }else if(guest < random){

       guest = prompt("you enter the lessor value");

    }else if(guest > random){
        guest = prompt("you enter the greater value");
      
    }

}


