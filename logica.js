var quantidade = document.getElementById('quantidade')
quantidade.addEventListener('change', () => {
    if (quantidade.value == 0) {
        document.querySelector('.pokemon-boxes').innerHTML = "";
    } else if (parseInt(quantidade.value) < 0) {
        alert('Insira uma quantidade válida')
    } else {
        pegaPokemon(quantidade.value)
    }

    quantidade.value = "";
})


function pegaPokemon(quantidade) {
    fetch(`https://pokeapi.co/api/v2/pokemon?limit=${quantidade}`)
        .then(response => response.json())
        .then(allpokemon => {

            let pokemons = [];
            // todos os pokemons e dados individuais
            allpokemon.results.forEach((val) => {
                fetch(val.url)
                    .then(response => response.json())
                    .then(pokemonSingle => {
                        pokemons.push({
                            nome: val.name,
                            imagem: pokemonSingle.sprites.front_default,
                            grito: pokemonSingle.cries.latest,
                            peso: pokemonSingle.weight,
                            altura: pokemonSingle.height
                        })

                        //espera todos os dados carregarem antes de exibir
                        if (pokemons.length === parseInt(quantidade)) {

                            const pokemonBoxes = document.querySelector('.pokemon-boxes');
                            pokemonBoxes.innerHTML = "";

                            //renderiza as caixas dos pokemons 
                            pokemons.map(function (val) {
                                pokemonBoxes.innerHTML += `
                                <div class="pokemon-box">
                                    <img src=${val.imagem} alt="">
                                        <div class="status">
                                            <h3>Altura: ${val.altura}m</h3>
                                            <h3>Peso: ${val.peso}kg</h3>
                                        </div>
                                    <p>${val.nome}</p>
                                </div>`;
                            })

                            // adiciona os gritos dos pokemons 
                            const imagens = document.querySelectorAll('.pokemon-box img')
                            imagens.forEach((img, index) => {
                                img.addEventListener('click', () => {
                                    const audioUrl = pokemons[index].grito;

                                    if (audioUrl) {

                                        new Audio(audioUrl).play();

                                    } else {
                                        alert(`O pokemon ${val.nome} não tem um grito disponível`)
                                    }

                                })

                            })
                            console.log(pokemons)

                        }


                    })


            })

        })

}

