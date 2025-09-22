import React from 'react';
import './Country.css'
const Country = ({ country }) => {
    const {name, flags, population, area} = country;
    const { common, official } = name;
    const { population: populationCount } = population;
    const { area: areaSize } = area;
    const {png, alt} = flags.flags;
    const handleVisited = () =>{
        alert(`You have visited ${common}`);
    }
    return (
        <div className='country'>
            <h3>Official Name : {official}</h3>
            <h3>Common Name : {common}</h3>
            <img className='' src={png} alt={alt} />
            <h3>Population: {populationCount}</h3>
            <h3>Area: {areaSize} km² {
                areaSize > 1000000 ? " (Big Country)" : " (Small Country)"
            }</h3>
            <button onClick={handleVisited}>Not Visited</button>
        </div>
    );
};

export default Country;