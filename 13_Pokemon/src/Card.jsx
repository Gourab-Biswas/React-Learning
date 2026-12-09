import React from 'react'

const Card = ({pokemonData}) => {
  return (
    <div className='card'>

        <div className="image">
            <img src={pokemonData.sprites.other.dream_world.front_default}/>
        </div>
        <div className="name">
            <p>{pokemonData.name}</p>
        </div>
        <div className="types">
        <p className='type'>
            {
                pokemonData.types.map((curElem)=>{
                    // console.log(curElem);
                    return(curElem.type.name);
                    
                    
                }).join(" , ")
            }
        </p>
        </div>
        <div className="details">
            <div>
                <p>{pokemonData.weight}</p>
                <p className='cardDetails'>weight</p>
            </div>
            <div>
                <p>{pokemonData.height}</p>
                <p className='cardDetails'>Height</p>
            </div>
            <div>
                <p>{pokemonData.height}</p>
                <p className='cardDetails'>Height</p>
            </div>
          
            {/* <p> <span className='cardDetails'> weight </span></p>
            <p> <span className='cardDetails'>  </span></p>
            <p> <span className='cardDetails'>  </span></p> */}
        </div>

    </div>
  )
}

export default Card