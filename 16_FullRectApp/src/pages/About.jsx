import React, { useEffect, useState } from 'react'
import countrys from '../api/countryData.json'

const About = () => {

  const [countryApiData, setCountryApiData] = useState([])
  useEffect(()=>{
    console.log(countrys);
    setCountryApiData(countrys)
  },[])
  return (
    <div className='about'>
      <div className="container">
        <div className="heading-title">
          <h1> here are the interesting facts we're proud of </h1>
        </div>
        <div className="card-container grid">
          {
            countryApiData.map((curElem)=>{
              const {countryName,id,capital,population,interestingFact} = curElem
              return <div className="card" key={id}>
                  <h2>{countryName}</h2>
                  <p><span>Capital:</span> {capital}</p>
                  <p><span>Population:</span> {population}</p>
                  <p><span>InterestingFact:</span> {interestingFact}</p>
              </div>
            })
          }
        </div>
      </div>
    </div>
  )
}

export default About