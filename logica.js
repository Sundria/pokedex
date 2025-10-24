const quantidadeInput = document.getElementById('quantidade');
const pokemonContainer = document.querySelector('.pokemon-boxes');

quantidadeInput.addEventListener('change', handlePokemonRequest);

async function handlePokemonRequest() {
    const quantidade = parseInt(quantidadeInput.value, 10);

    quantidadeInput.value = "";

    if (isNaN(quantidade) || quantidade < 0) {
        alert('Insira uma quantidade válida (número maior ou igual a 0).');
        pokemonContainer.innerHTML = "";
        return;
    }

    if (quantidade === 0) {
        pokemonContainer.innerHTML = "";
        return;
    }

    try {
        pokemonContainer.innerHTML = "<p>Carregando...</p>";
        await pegaPokemon(quantidade);
    } catch (error) {
        console.error("Falha ao buscar Pokémon:", error);
        pokemonContainer.innerHTML = "<p>Erro ao carregar os Pokémon. Tente novamente.</p>";
        alert("Ocorreu um erro ao buscar os dados dos Pokémon.");
    }
}

async function pegaPokemon(quantidade) {
    const listResponse = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${quantidade}`);
    const listData = await listResponse.json();

    const detailPromises = listData.results.map(pokemon => fetch(pokemon.url).then(res => res.json()));

    const pokemonsDetails = await Promise.all(detailPromises);

    const pokemons = pokemonsDetails.map(detail => ({
        nome: detail.name,
        imagem: detail.sprites.front_default,
        grito: detail.cries.latest,
        peso: detail.weight / 10,
        altura: detail.height / 10,
    }));

    renderPokemons(pokemons);
}

function renderPokemons(pokemons) {
    const pokemonHTML = pokemons.map((pokemon) => `
        <div class="pokemon-box" data-grito="${pokemon.grito || ''}" data-nome="${pokemon.nome}">
            <img src="${pokemon.imagem}" alt="Imagem do ${pokemon.nome}">
            <div class="status">
                <h3>Altura: ${pokemon.altura} m</h3>
                <h3>Peso: ${pokemon.peso} kg</h3>
            </div>
            <p>${pokemon.nome}</p>
        </div>`
    ).join('');

    pokemonContainer.innerHTML = pokemonHTML;
}

pokemonContainer.addEventListener('click', (event) => {
    const pokemonBox = event.target.closest('.pokemon-box');
    if (!pokemonBox) return;
    const audioUrl = pokemonBox.dataset.grito;
    const pokemonName = pokemonBox.dataset.nome;

    if (audioUrl) {
        new Audio(audioUrl).play();
    } else {
        alert(`O pokemon ${pokemonName} não tem um grito disponível.`);
    }
});

