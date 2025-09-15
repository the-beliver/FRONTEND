// let arr = [2,4,6,7,9,8,6];
// let num = 5;

// function largerNumber(arr,num){
//     for(let i=0; i<arr.length; i++){
//         if(arr[i] > num){
//             console.log(arr[i]);
//         }
//     }
// }

// largerNumber(arr,num);

// question no 2

// let str = "abcdabcdefgggh";

// function validstring(str){

//     let ans = "";
//     for(let i=0; i<str.length; i++){
//         // let currindex = str[i];
//         if(ans.indexOf(str[i]) == -1){

//             // ans += currindex;
//             ans += str[i];
//         }
//     }
//         return ans;
// }

// let finalstr = validstring(str);
// console.log(finalstr);

// question no 3

// let arr = ["Austria", "Germany", " America","india","indonatia","united arab"];

// function longstring(arr){
//     let ans = "";
//     for(let i=0; i<arr.length; i++){
//         if(arr[i].length > ans.length){
//             ans = "";
//             ans += arr[i];

//         }
//     }
//     return ans;
// }

// let finalstr = longstring(arr);
// console.log(finalstr);

// question no 4
// let name = "choumin";

// function vowel(name){
//     let count = 0;
//     for(let i=0; i<name.length; i++){

//         if( name[i] == "a" ||
//             name[i] == "u" ||
//             name[i] == "e" ||
//             name[i] == "i" ||
//             name[i] == "o" 
//         ){
//             count ++;
//         }
//     }
//     return count;
// }

// let finalans = vowel(name);
// console.log(finalans);

// question no 5

let start = 100; 
let end = 200;

function range(start, end){
    let diff = end - start
    let ans = Math.floor(Math.random() * diff) + start;
    return ans;
}

let finalans = range(start, end);
console.log(finalans);
