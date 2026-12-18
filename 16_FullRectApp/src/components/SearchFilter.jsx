import React from "react";

const SearchFilter = ({search,setSearch,filter,setFilter}) => {
  return (
    <div className="s-f">
      <input type="text" placeholder="Search..." name="searchingCountry" autoComplete="off" value={search} onChange={(e)=>{
        setSearch(e.target.value)
      }}/>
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
