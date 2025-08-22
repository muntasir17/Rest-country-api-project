let scrollRevealOption = {
    distance: "15px",
    duration: 400,
};
ScrollReveal().reveal(".conta", {
    ...scrollRevealOption,
    origin: "top",
});
ScrollReveal().reveal(".conta", {
     ...scrollRevealOption,
     delay: 400,
});
let displayCOnta = document.querySelector(".displayCOnta");
let countryContainer = document.querySelector(".countryContainer");
let btn = document.querySelector(".btn");
let inp = document.querySelector(".inp")
let res = document.querySelector(".res");

let imgTag = document.querySelector(".imgTag");
let countryName = document.querySelector(".countryName");
let regionName = document.querySelector(".regionName");
let capitalName = document.querySelector(".capitalName");
let coutrPopulation = document.querySelector(".population");

btn.addEventListener("click",()=>{
let input = inp.value;
if(input === ""){
res.innerHTML = `Enter valid Country Name`;
setTimeout(() => {
res.innerHTML = ""
}, 1000);
}else{
countryContainer.classList.remove("hidden");
displayCOnta.classList.add("hidden");
    fetch(`https://restcountries.com/v3.1/name/${input}?fullText=true`)
    .then(response => response.json())
    .then(data => {
    console.log(data);
imgTag.src = data[0].flags.png;
countryName.innerHTML = `Country : ${data[0].name.common}`;
regionName.innerHTML = `Region : ${data[0].region}`;
capitalName.innerHTML = `Capital : ${data[0].capital[0]}`;
coutrPopulation.innerHTML = `Population : ${data[0].population}` ;
})
.catch(p => {
res.innerHTML = `Not Found 404`;
setTimeout(() => {
res.innerHTML = ""
}, 1000);
})
}
});






