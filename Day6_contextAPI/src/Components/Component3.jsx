import React, { useContext } from 'react'
import Component4 from './Component4'
import { Mystore } from '../context/MyContext';

const Component3 = () => {
    
    let ld = useContext(Mystore);

    console.log(ld)

    return (
    <div>
        <Component4/>
    </div>
  )
}

export default Component3