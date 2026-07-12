let btn=document.getElementById("new-quote");
let quote=document.querySelector(".quote");
let author=document.querySelector(".author");
async  function generate(e){
    quote.innerText="Loading...";
    author.innerText="";
    const  url='https://dummyjson.com/quotes/random';
    try{
        const response=await fetch(url);
        const data=await response.json();
        quote.innerText=data.quote;
        author.innerText="~"+data.author;
    }
    catch(error){
        console.log(error);
    }
}