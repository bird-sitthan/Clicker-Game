const pokedex = document.getElementById("pokedex");
const btnNew = document.getElementById("btn-new");

btnNew.addEventListener("click", async () => {
  // Random Pokémon
  const randomId = Math.floor(Math.random() * 200) + 1;

  const findPokemon = await fetch(
    `https://pokeapi.co/api/v2/pokemon/${randomId}`,
  );

  const data = await findPokemon.json();

  console.log(data);

  // Create div
  const div = document.createElement("div");

  // Create image
  const img = document.createElement("img");
  img.src = data.sprites.front_default;

  // Create name
  const name = document.createElement("p");
  name.textContent = data.name;

  // Add image and name into div
  div.append(img, name);

  // Remove when click
  div.addEventListener("click", () => {
    div.remove();
  });

  // Add div into pokedex
  pokedex.append(div);
});
