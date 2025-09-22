import React from 'react';
import { use, useState } from 'react';
import Country from '../Country/Country';
import './Countries.css'
const Countries = ({ countriesPromise }) => {
    const countriesData = use(countriesPromise);
    const [visitedCountries, setVisitedCountries] = useState([]);
    const [visitedFlag, setVisitedFlag] = useState([])

    const handleVisitedCountries = (country) => {
        console.log(`Clicked ${country}`);
        setVisitedCountries([...visitedCountries, country]);
    }

    const handleVisitedFlag = (flag) =>{
        console.log(`Clicked visited Flag ${flag}`);
        setVisitedFlag([...visitedFlag, flag]);
        // console.log(visitedFlag);
    }

    // console.log(countriesData.countries);
    const countries = countriesData.countries;
    return (
        <div >
            <h2>In the Countries: {countries.length}</h2>
            <h3>Total Country Visited: {visitedCountries.length}</h3>
            <h3>Total Flags Visited: {visitedFlag.length}</h3>
            
            <ol>
                {
                    visitedCountries.map((country) => <li key={country}>{country}</li>)
                }
            </ol>
            <div className='visited-flags'>
                {
                    visitedFlag.map((flag, index) => <img key={index} src={flag} alt="Visited Flag" />)
                }
            </div>
            <div className='countries'>
                {
                countries.map(country => <Country key={country.cca3.cca3} country={country} handleVisitedCountries={handleVisitedCountries} handleVisitedFlag={handleVisitedFlag}></Country>)
            }
            </div>
            
        </div>
    );
};

export default Countries;