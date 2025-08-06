import { useEffect, useState } from "react";
import "./App.css";

export default function App() {
  const [pokemons, setPokemons] = useState([]);
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    async function fetchPokemons() {
      const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151");
      const data = await res.json();

      const detailed = await Promise.all(
        data.results.map(async (p) => {
          const res = await fetch(p.url);
          return await res.json();
        })
      );

      setPokemons(detailed);
    }

    fetchPokemons();
  }, []);

  const filteredPokemons = pokemons.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  function getTypeColor(type) {
    const colors = {
      fire: "#F08030",
      water: "#6890F0",
      grass: "#78C850",
      electric: "#F8D030",
      bug: "#A8B820",
      normal: "#A8A878",
      poison: "#A040A0",
      ground: "#E0C068",
      fairy: "#EE99AC",
      fighting: "#C03028",
      psychic: "#F85888",
      rock: "#B8A038",
      ghost: "#705898",
      ice: "#98D8D8",
      dragon: "#7038F8",
      dark: "#705848",
      steel: "#B8B8D0",
      flying: "#A890F0",
    };
    return colors[type] || "#A8A878";
  }

  return (
    <div className={`app ${darkMode ? "dark" : "light"}`}>
      <header className="header">
        <h1 className="title">Pokédex</h1>
        <div className="controls">
          <button
            className="theme-toggle"
            onClick={() => setDarkMode((prev) => !prev)}
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          <input
            type="text"
            placeholder="Rechercher un Pokémon"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search"
          />
        </div>
      </header>

      <div
        className={`pokedex ${filteredPokemons.length === 1 ? "center-one" : ""}`}
      >
        {filteredPokemons.length > 0 ? (
          filteredPokemons.map((pokemon) => {
            const type = pokemon.types[0].type.name;
            return (
              <div
                key={pokemon.id}
                className="card"
                style={{ backgroundColor: getTypeColor(type) }}
              >
                <img
                  src={pokemon.sprites.front_default}
                  alt={pokemon.name}
                  className="sprite"
                />
                <h2>{capitalize(pokemon.name)}</h2>
                <p># {pokemon.id}</p>
                <p>Type : {capitalize(type)}</p>
              </div>
            );
          })
        ) : (
          <div className="error-container">
            <p className="error-msg">Aucun Pokémon trouvé !</p>
          </div>
        )}
      </div>
    </div>
  );
}