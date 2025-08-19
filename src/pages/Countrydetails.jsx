import React, {useEffect,useState } from 'react'
import { useParams } from 'react-router-dom';


const Countrydetails = () => {
    const {name} =useParams();
    const [countryData,setCountryData]=useState({})
    const [isLoading,setIsLoading]=useState(true);
     useEffect(()=>{
            fetch(`https://restcountries.com/v3.1/name/${name}?fields=name,capital,flags,region,population`)
            .then((res)=>res.json())
             .then((data)=>{
                console.log(data);
                setCountryData(data[0]);
            })
            .finally(()=>{
                setIsLoading(false);
            })
    
        },[name]);

        if(isLoading){
             return <p className="text-center mt-10 text-xl">Loading...</p>;
        }

  return (
    <div><h2 className='text-2xl font-bold'>{countryData?.name?.common}</h2>
    <img className='h-32 w-48 m-auto' src= {countryData?.flags?.svg} alt=""/>
    <p><b>Capital:</b> {countryData?.capital?.[0]}</p>
    <p><b>Region</b> {countryData?.region}</p>
    <p><b>Population:</b> {countryData?.population}</p>
    </div>

  )
}

export default Countrydetails