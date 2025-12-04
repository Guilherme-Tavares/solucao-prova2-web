import './PokemonCard.css'

function PokemonCard({ pokemon }) {
  if (!pokemon) {
    return null
  }

  const traduzirStat = (statName) => {
    const traducoes = {
      'hp': 'HP',
      'attack': 'Ataque',
      'defense': 'Defesa',
      'special-attack': 'Ataque Especial',
      'special-defense': 'Defesa Especial',
      'speed': 'Velocidade'
    }
    return traducoes[statName] || statName
  }

  const tipos = pokemon.types ? pokemon.types.map(tipo => tipo.type.name) : []
  const habilidades = pokemon.abilities ? pokemon.abilities.map(ab => ab.ability.name) : []
  const peso = pokemon.weight ? pokemon.weight / 10 : 0

  return (
    <div className="pokemon-card">
      <div className="pokemon-header">
        <h2 className="pokemon-nome">{pokemon.name}</h2>
        <span className="pokemon-id">#{pokemon.id}</span>
      </div>

      <div className="pokemon-imagem-container">
        <img
          src={pokemon.sprites?.other?.['official-artwork']?.front_default || pokemon.sprites?.front_default || ''}
          alt={`Imagem do ${pokemon.name}`}
          className="pokemon-imagem"
          onError={(e) => { e.target.src = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/0.png' }}
        />
      </div>

      <div className="pokemon-info">
        <div className="info-section">
          <h3>Tipos</h3>
          <div className="tipos-container">
            {tipos.map((tipo) => (
              <span key={tipo} className={`tipo-badge tipo-${tipo}`}>
                {tipo}
              </span>
            ))}
          </div>
        </div>

        <div className="info-section">
          <h3>Estatísticas</h3>
          <div className="stats-container">
            {pokemon.stats && pokemon.stats.map((stat) => (
              <div key={stat.stat.name} className="stat-item">
                <span className="stat-name">{traduzirStat(stat.stat.name)}:</span>
                <span className="stat-value">{stat.base_stat}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="info-section">
          <h3>Habilidades</h3>
          <div className="habilidades-container">
            {habilidades.map((habilidade) => (
              <span key={habilidade} className="habilidade-badge">
                {habilidade}
              </span>
            ))}
          </div>
        </div>

        <div className="info-section">
          <h3>Peso e Altura</h3>
          <div className="peso-altura">
            <p>Peso: {pokemon.weight ? (pokemon.weight / 10).toFixed(1) : 0} kg</p>
            <p>Altura: {pokemon.height ? (pokemon.height / 10).toFixed(1) : 0} m</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PokemonCard

