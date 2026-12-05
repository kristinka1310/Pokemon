let url = ' https://pokeapi.co/api/v2/pokemon/'
let resultElement = document.getElementById("result")
let searcheElemrnt = document.getElementById("search")
let submit = document.getElementById("submit")
 
submit.addEventListener('click', (event)=> {
    search(searcheElemrnt.value)
})

function search(pokemonName){
    fetch(url+pokemonName.toLowerCase()).then(async (response)=>{
        let data = await response.json()
        console.log(data)
        drawPokemon(data)
    })
}
function drawPokemon(pokemon){
resultElement.innerHTML =""
let pokemonElement = document.createElement("div")
pokemonElement.classList.add("pokemon")
pokemonElement.innerHTML = `
<p>id : ${pokemon.id}</p>
<hr>
<h1>${pokemon.name}</h1>
<img src="${pokemon.sprites.front_default}">
`
let typList = document.createElement('ul')
populateList(pokemon.types,typList)
pokemonElement.appendChild(typList)
resultElement.appendChild(pokemonElement)
}
function populateList(types, ul){
 types.forEach((type)=> {
 let typeIrem = document.createElement('li')
 typeIrem.innerText = type.type.name
 ul.appendChild(typeIrem)
 })

}