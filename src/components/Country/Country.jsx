import {useState} from 'react';
import './Country.css'
const Country = ({ country, handleVisitedCountries, handleVisitedFlag }) => {
    const [visited, setvisited] = useState(false);

    


    const {name, flags, population, area} = country;
    const { common, official } = name;
    const { population: populationCount } = population;
    const { area: areaSize } = area;
    const {png, alt} = flags.flags;


    const handleVisited = () =>{
        alert(`You have visited ${common}`);
        if (!visited){
            setvisited(true);
            alert(`You have visited ${common}`);
        }else{
            setvisited(false);  
            alert(`You have unvisited ${common}`);
        }
        handleVisitedCountries(common);
        // or
        // other ways to do this
        // setvisited(visited ? false : true);
        // or
        // setvisited(!visited);
    }

    


    return (
        // <div className={`country ${visited && 'country-visited`}> 
        <div className={`country ${visited ? "country-visited" : ""}`}> 
            <h3>Official Name : {official}</h3>
            <h3>Common Name : {common}</h3>
            <img className='' src={png} alt={alt} />
            <h3>Population: {populationCount}</h3>
            <h3>Area: {areaSize} km² {
                areaSize > 1000000 ? " (Big Country)" : " (Small Country)"
            }</h3>
            <button onClick={handleVisited}>
                {visited ? "Visited" : "Not Visited"}
            </button>

            <button onClick={() => {handleVisitedFlag(png)}}>Add Visited Flag</button>
        </div>
    );
};

export default Country;