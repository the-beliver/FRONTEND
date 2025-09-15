// let url = "https://catfact.ninja/fact";

// fetch(url)
//  .then((res)=>{
//     console.log(res);
//     return res.json();
//  })
//  .then((data)=>{
//     console.log(data.fact);
//     return fetch(url);
//  })
//  .then((res)=>{
//     return res.json();
//  })
//  .then((data2)=>{
//     console.log(data2.fact);
//  })
//  .catch((err)=>{
//     console.log(err);
//  });

 //     ***** using the async and await passing the api call *****

//  let url = "https://catfact.ninja/fact";

//  async function getFact() {
//     try{
//     let res = await fetch(url);
//     let data = await res.json();
//     console.log(data.fact);

//     let res1 = await fetch(url);
//     let data1 = await res1.json();
//     console.log(data1.fact);

//     }catch(err){
//         console.log(err);
//     }
//  }

//  getFact();


//      ***** Axios using for api *******

//  let url = "https://catfact.ninja/fact";
//  let button = document.querySelector("#result");
//  let p = document.querySelector("p");

//    button.addEventListener("click",async()=>{
//     let fact = await getFact();
//     console.log(fact);
//     let result = document.querySelector("p");
//     result.innerText = fact;
//     });

//  async function getFact() {
//     try{
//         let res = await axios.get(url);
//        return res.data.fact;
       
       

//     }catch(err){
//         console.log(err);
//     }
//  }

 //     ****** Dog picture api ******

//  let url = "https://dog.ceo/api/breeds/image/random";
//  let button = document.querySelector("#result");


//    button.addEventListener("click",async()=>{
//     let fact = await getFact();
//     console.log(fact);
//     let result = document.querySelector("img");
//     result.setAttribute("src",fact);

//     });

//  async function getFact() {
//     try{
//         let res = await axios.get(url);
//        return res.data.message;
       
       

//     }catch(err){
//         console.log(err);
//     }
//  }

//      **** sending header with api ****

 const url = "https://icanhazdadjoke.com/";

 async function getjokes() {
    try{
        const config = { headers: { Accept: "application/json"}};
        let res = await axios.get(url,config);
        console.log(res.data.joke);     
       }catch(err){
          console.log(err);
     }
  }

  getjokes();
