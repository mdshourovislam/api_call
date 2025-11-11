import React, { useEffect, useState } from 'react'
import Racipe from './component/Racipe'
import axios from 'axios'

const App = () => {
  const [recipe, setRicepe] = useState([])

  useEffect(()=>{

    axios.get('https://dummyjson.com/recipes')
    .then((res)=>{
      setRicepe(res.data.recipes)

    })
    



  },[])
  return (
    <div className='flex flex-wrap'>

    {
      recipe.map((item)=>(

        <Racipe image={item.image } name={item.name} cuisine={item.cuisine} mealType={item.mealType}/>
      ))
    }

    
    </div>
  )
}

export default App