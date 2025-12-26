import React from 'react'

const HeroLargVdo = ({vdo}) => {
  return (
    <div>
        <video autoPlay loop>
            <source src={vdo}/>
        </video>
    </div>
  )
}

export default HeroLargVdo