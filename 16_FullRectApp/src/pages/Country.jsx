import React, { useEffect, useState, useTransition } from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import { NavLink } from "react-router-dom";
import About from "./About";
import SearchFilter from "../components/SearchFilter";

const Country = () => {
const [isPending, startTransition] = useTransition();
const [countryData, setCountryData] = useState([])
const [search, setSearch] = useState('')
const [filter, setFilter] = useState("all")

  // const fetchData = () => {
  //   fetch("https://api.restcountries.com/countries/v5?limit=100", {
  //     headers: {
  //       Authorization: "Bearer rc_live_4f2a6e83fd06476f951b3fa871752a67",
  //     },
  //   })
  //     .then(function (response) {
  //       return response.json();
  //     })
  //     .then(function (data) {
  //       console.log(data.data.objects);
  //     });
  // };



  const fetchData = () => {
    fetch("https://countries.dev/countries")
      .then(function (response) {
        return response.json();
      })
      .then(function (data) {
        setCountryData(data)
      });
  };



  useEffect(() => {

    startTransition(()=>{
      fetchData();
    })
  }, []);

// console.log(countryData);


const doSearch = (curElem)=>{
  if(search){
    return curElem.name.toLowerCase().includes(search.toLowerCase())
  }else{
    return curElem
  }
}

const doFilter=(curElem)=>{
  console.log(curElem);
  
  if(filter == "all"){
    return curElem
  } 
  return curElem.region.toLowerCase() === filter
}




const updatedData = countryData.filter((curElem)=>doSearch(curElem) && doFilter(curElem))



if(isPending){
  return <div className="loading"><h1>Loading...</h1></div>
}


  return (
    <div className="country container">
      <div className="searchAndFilter">
        <SearchFilter search={search} setSearch={setSearch} filter={filter} setFilter={setFilter} countryData={countryData} setCountryData={setCountryData} />
      </div>
      <div className="country-cards ">
        {
          updatedData.map((curElem,idx)=>{
            return (
              <div className="c-card" key={idx}>
                <div className="flag">
                  <img src={curElem.flags.svg} alt="flag" />
                </div>
                <div className="name">
                  <h1>{curElem.name.length > 13 ? curElem.name.slice(0,13) + "..." : curElem.name}</h1>
                </div>
                <div className="c-details">
                    <p><span>Region:</span> {curElem.region}</p>
                    <p><span>Capital:</span> {curElem.capital}</p>
                    <p><span>Population:</span> {curElem.population}</p>
                </div>
                <NavLink to={`/country/${curElem.alpha2Code}`}>
                <button className="btn">Read More <FaArrowRightLong/></button>
                </NavLink>
              </div>
            )
          })
        }
      </div>

    </div>
  )
};

export default Country;
