let arr = [8,7,2,1,9,3];

const arrayaverage = (arr) =>{
    let sum = 0;
     for(let i=0; i<arr.length; i++){
        sum += arr[i];
     }
     
     return sum/arr.length;
}

let avg = arrayaverage(arr);
console.log(avg);
