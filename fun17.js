etch("https://pokeapi.co/api/v2/pokemon/ditto")
  .then(response => response.json())
  .then(data => {
    console.log("Nombre:", data.name);
    console.log("Peso:", data.weight);
  })
  .catch(error => console.log(error));