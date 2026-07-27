const FRONT_SPRITE_URL = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/";

// Return n (default 30) random Ghost type pokemon objects with properties name and imageUrl
export default (rawData, n = 30) => {
    if(n > 95) {
        throw new Error('Requested pokemon cannot exceed 95!');
    }

    const pokemonData = [];
    const usedIndices = [];
    
    
    for (let i = 0; i < n; i++) {
        let index = Math.floor(Math.random() *rawData.length);
        while(usedIndices.includes(index)) {
            index = Math.floor(Math.random() *rawData.length);
        }
        usedIndices.push(index);
        
        const pokemon = rawData[index].pokemon;
        const id = pokemon.url.split('/').at(-2);

        pokemonData.push({
            id: +id,
            name: pokemon.name.split('-').map(word => word.at(0).toUpperCase() + word.slice(1)).join(" "),
            imageUrl: `${FRONT_SPRITE_URL}${id}.png`
        })
    }

    return pokemonData;
    
}