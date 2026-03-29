import React,{useState} from 'react'

const Counter = () => {
    let [count,setCount] = useState(0);

    function Increment(){
        if(count == 10){
            return
        }else{
            setCount(count+1)
        }
    }
    function Decrement(){
        if(count == -10){
            return
        }else{
            setCount(count-1)
        }
    }
    function Reset(){
       setCount(0)
    }

  return (
    <div className='counter'>
      <h1>{count}</h1>
      <div className='btn'>
      <button onClick={Increment}>Inc</button>
      <button onClick={Decrement}>Dec</button>
      <button onClick={Reset}>Rest</button>
      </div>
    </div>
  )
}

export default Counter
