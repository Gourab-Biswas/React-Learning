import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import Card from "./Card";

const Pokemon = () => {
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search,setSearch] = useState('');


  const API = "https://pokeapi.co/api/v2/pokemon?limit=500";

  const getdata = async () => {
    try {
      let res = await fetch(API);
      let data = await res.json();
      // console.log(data.results);

      const urls = data.results.map(async (curElem) => {
        // console.log(curElem.url);
        const res = await fetch(curElem.url);
        const data = await res.json();
        // console.log(data);
        return data;
      });

    //   console.log(urls);
      Promise.all(urls).then((res) => {
        //   console.log(res);
          setPokemon(res)
          setLoading(false)
      });

    //   console.log(realData);


    } catch (error) {
      console.log(error);
      setLoading(false)
    }
  };

  useEffect(() => {
    getdata();
  }, []);


  // if(pokemon) console.log(pokemon);
  
  if(loading){
    return(
        <div>
            <h3>Loading...</h3>
        </div>
    )
  }

  //* Search functionality

  const searchedData = pokemon.filter((curElem)=>{
    return(curElem.name.toLowerCase().includes(search.toLowerCase()));
  })
  // console.log(searchedData);
  

  return (
    <>
      <div>
        <h1>Pokemon Card</h1>
      </div>
      <div className="formfield">
        <form onSubmit={(e)=>{
          e.preventDefault()
        }}>
          <input type="text" placeholder="Search..." value={search} onChange={(e)=>setSearch(e.target.value)}/>
        </form>
      </div>
      <section className="card-container">
        <ul>
            {
                searchedData.map((curElem)=>{
                    return <Card key={curElem.id} pokemonData={curElem}/>
                })
            }
        </ul>
      </section>
    </>
  );
};

export default Pokemon;
