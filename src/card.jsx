import react, {useState} from 'react'



const Card = () => {
    const [count, setCount] = useState(0)
    const increment = () => {
        setCount(prev => prev+1)
    }
    const decrement = () =>{
        setCount(prev => prev-3)
    }
    return (
        <div className="card"> 
            <div>
                <p>{count}</p>
                <button onClick={increment}>Increment  </button>
                <button onClick={decrement}>Decrement</button>
            </div>
        </div>
    )
}

export default Card;