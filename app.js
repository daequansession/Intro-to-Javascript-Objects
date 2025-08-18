const game = {
  party: [],
  gyms: [
    { location: "Pewter City", completed: true, difficulty: 1 },
    { location: "Cerulean City", completed: true, difficulty: 2 },
    { location: "Vermilion City", completed: false, difficulty: 3 },
    { location: "Celadon City", completed: false, difficulty: 4 },
    { location: "Fuchsia City", completed: false, difficulty: 5 },
    { location: "Saffron City", completed: false, difficulty: 6 },
    { location: "Cinnabar Island", completed: false, difficulty: 7 },
    { location: "Viridian City", completed: false, difficulty: 8 },
  ],
  items: [
    { name: "potion", quantity: 4 },
    { name: "pokeball", quantity: 8 },
    { name: "rare candy", quantity: 99 },
  ],
  difficulty: "Med"
}
// push pikachu
const pikachu = pokemon.find((p) => p.name === "Pikachu"); {
    game.party.unshift("Pickachu");
}
// add otra poke a
let newPokemon = ["Bulbasaur", "Charmander", "Squirtle"];
for (let i = 0; i < newPokemon.length; i++) {
    pokemon.push(pokemon[i]);
}
 // loop through gym
  for (let i = 0; i < gyms.length; i++) {
    if (gyms[i].difficulty < 3) {
        gyms[i].completed = true;
    }
  }

console.log(pokemon);



