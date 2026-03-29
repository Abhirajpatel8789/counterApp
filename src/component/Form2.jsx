import React, { useState } from 'react'

const Form2 = () => {
    let [inputValue,setInputValue] = useState("");
    function Add(){
       
    }
  return (
    <div>
        <form onSubmit={Add}>
            <input type="text" />
            <button>Submit</button>
        </form>
        <p></p>
      
    </div>
  )
}

export default Form2
