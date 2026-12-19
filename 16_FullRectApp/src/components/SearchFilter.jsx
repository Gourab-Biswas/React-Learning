import React from "react";

const SearchFilter = ({search,setSearch,filter,setFilter,countryData,setCountryData}) => {



  const handleSort=(value)=>{

    const sortCountry = [...countryData].sort((a,b)=>{
      return value == "asc" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
    })

    setCountryData(sortCountry)
  }


  return (
    <div className="s-f">
      <input type="text" placeholder="Search..." name="searchingCountry" autoComplete="off" value={search} onChange={(e)=>{
        setSearch(e.target.value)
      }}/>

<div className="asds">

  <button className="btn" onClick={()=>handleSort("asc")}>Asc</button>
      <button className="btn" onClick={()=>handleSort("dec")}>Dec</button>

</div>
      <select name="continent" id="continent" value={filter} onChange={(e)=>{
        setFilter(e.target.value)
      }}>
        <option value="all">All</option>
        <option value="asia">Asia</option>
        <option value="africa">Africa</option>
        <option value="america">America</option>
        <option value="europe">Europe</option>
        <option value="oceania">Oceania</option>
      </select>
    
    </div>
  );
};

export default SearchFilter;
