import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const Countrylist = () => {
    const [countryDatas,setCountryDatas]=useState([])
    const [isLoading,setIsLoading]=useState(true);
    useEffect(()=>{
        fetch("https://restcountries.com/v3.1/all?fields=name,capital,flags,region,population")
        .then((res)=>res.json())
         .then((data)=>{
            console.log(data);
            setCountryDatas(data);
        })
        .finally(()=>{
            setIsLoading(false);
        })

    },[])

  return (
    <div>
        <h1 className='text-3xl font-bold'>Countries</h1>
        <div className="card-container grid grid-cols-4 mt-4 gap-4">
            {countryDatas.map((country)=>{
                return(
                     <Link key={country.name.common} to={ `/country/${country.name.common}`}className="card p-4 border rounded-xl shadow-md">
                <img className='w-full h-32 object-contain' src={country.flags.svg} alt={country.name.common} />
                <h2 className='text-xl '>{country.name.common}</h2>
            </Link >
                )
            })}

        </div>
    </div>
  )
}

export default Countrylist