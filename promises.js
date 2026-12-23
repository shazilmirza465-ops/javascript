const countriesAPI = 'https://restcountries.com/v2/all';

const URL = 'https://catfact.ninja/facts';
const factPara = document.querySelector("#fact");
const btn = document.querySelector("#btn")

// const getCatFacts = async () => {
//     console.log("getting data....");

//     let response = await fetch(URL);
//     console.log(response);

//     let data = await response.json();

//     factPara.innerText = data.data[2].fact;
// };

function getCatFacts(){
    fetch(URL).then((response)=>{
        return response.json();
    }).then((data)=>{
        console.log(data);
        factPara.innerText = data.data[2].fact;
    })
}
btn.addEventListener("click",getCatFacts);

