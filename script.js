
let url3 = "https://api.dictionaryapi.dev/api/v2/entries/en/";
let btn = document.querySelector("button")

btn.addEventListener("click", async () => {
        

let partOFSpeechs = document.querySelector("#partOfSpeech");
let meaning = document.querySelector("#meaning");
let example = document.querySelector("#example")
let inp = document.querySelector("input").value
let result = await dictionaryapi(inp)


if(inp===""){
    alert("Enter your word")
    return;
}
else{
     inp===""
}

    
    // adding value to dictionary app
meaning.textContent = result[0].meanings[0].definitions[2].definition;
partOFSpeechs.textContent = result[0].meanings[0].partOfSpeech;
example.textContent=result[0].meanings[0];



})

async function dictionaryapi(inp) {
    try {

        let APiKey = await fetch(url3 + inp)
        let result = await APiKey.json();
        return result;
    }
    catch (err) {
        console.log(err)
    }

}


