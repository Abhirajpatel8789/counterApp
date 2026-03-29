import React, { useState } from 'react'

const Form1 = () => {
  let [inputValue,setInputValue] = useState("")
  
  function update(e){
    let value = e.target.value
    setInputValue(value)
  }

  return (
    <div>
        <form onChange={update}>
            <input type="text" />
        </form>

        <p>Value:{inputValue}</p>
      
    </div>
  )
}

export default Form1
