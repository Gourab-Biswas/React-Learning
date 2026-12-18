import React, { useEffect, useState, useTransition } from "react";
import { Link, NavLink, useParams } from "react-router-dom";

const CountryDetails = () => {
  const [isPending, startTransition] = useTransition();
  const [countryIndiData, setCountryIndiData] = useState([]);

  const params = useParams()

  const fetchData = () => {
    fetch(`https://countries.dev/name/${params.id}`)
      .then(function (response) {
        return response.json();
      })
      .then(function (data) {
        setCountryIndiData(data[0]);
      });
  };

  useEffect(() => {
    startTransition(() => {
      fetchData();
    });
  }, []);


//   console.log(params)
//   console.log(countryIndiData);
  


  if (isPending) {
    return (
      <div className="loading">
        <h1>Loading...</h1>
      </div>
    );
  }

  return(
    <div className="country-details">
        <div className="container grid">

            <div className="flagImg">
                <img src={countryIndiData.flags?.svg} alt="" />
            </div>

            <div className="country-content">
                <p>Name: <span>{countryIndiData.name}</span></p>
                <p>region: <span>{countryIndiData.region}</span></p>
                <p>languages: <span> {countryIndiData.languages?.map((lang) => lang.name).join(", ")}</span></p>
                <p>capital: <span>{countryIndiData.capital}</span></p>
                <p>borders: <span>{countryIndiData.borders?.map((bor)=> bor).join(",")}</span></p>
                <p>Population: <span>{countryIndiData.population}</span></p>
                <p>populationDensity: <span>{countryIndiData.populationDensity}</span></p>
                <p>timezones: <span>{countryIndiData.timezones?.map((time)=> time)}</span></p>
                <p>flag: <span>{countryIndiData.flag}</span></p>
                <p>area: <span>{countryIndiData.area}</span></p>
            </div>

        </div>
        <Link to={"/country"}>
                <button className="btn">Go Back</button>
        </Link>
    </div>
  )
};

export default CountryDetails;
