import React from 'react'

function Wonder({name,lnk, desc}) {
  return (
    
    <div className='flex flex-col gap-5'>
        <h1 className='text-3xl font-bold'>{name}</h1>
        <img src={lnk} alt={name}/>
        <p className='text-xl font-serif'>{desc}</p>
    </div>
  )
}

export default Wonder