import React from 'react';
import { use } from 'react';
import Country from '../Country/Country';
import './Countries.css'
const Countries = ({ countriesPromise }) => {
    const countriesData = use(countriesPromise);
    // console.log(countriesData.countries);
    const countries = countriesData.countries;
    return (
        <div >
            <h2>In the Countries: {countries.length}</h2>
            <div className='countries'>
                {
                countries.map(country => <Country key={country.cca3.cca3} country={country}></Country>)
            }
            </div>
            
        </div>
    );
};

export default Countries;