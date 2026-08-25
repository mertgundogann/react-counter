import { useState } from "react";

function Counter(props){
    const[amount,setAmount] = useState("");
    const [error, setError] = useState("");
    const [lastAction, setLastAction] = useState("");
    const increase = () => {
        props.setCount(prev=>prev+1);
        setLastAction("Increased by 1");
    }
    const decrease = () => {
        if(props.count>0){
            props.setCount(prev=>prev-1)
            setLastAction("Decreased by 1");
        }
    }
    const increaseByAmount = () => {
        if(Number(amount)<=0){
            setError("Please enter a value greater than zero.")
            return;
        }
        props.setCount(prev=>prev+Number(amount))
        setAmount("");
        setError("");
        setLastAction(`Increased by ${Number(amount)}`)
    }
    const decreaseByAmount = () => {

         if(Number(amount)<=0){
            setError("Please enter a value greater than zero.")
            return;
        }
        
       if(props.count<Number(amount)){
        props.setCount(0);
       }
       else{
        props.setCount(props.count-Number(amount))
        
       }
       setAmount("");
       setError("");
       setLastAction(`Decreased by ${Number(amount)}`)
    }
    const reset = () => {
        props.setCount(0);
        setLastAction("Reset")
    }
    return(
        <div>
            <p>Count : {props.count}</p>
            <button onClick={increase} >Increase 1</button>
            <button onClick={decrease} >Decrease 1</button>
            <button onClick={reset}>Reset</button>
            <input type="number" value={amount} onChange={(e)=>setAmount(e.target.value)} onKeyDown={(e)=>{
                if(e.key === "Enter"){
                    increaseByAmount();
                }
            }}/>
            <button onClick={increaseByAmount}>Increase by amount</button>
            <button onClick={decreaseByAmount}>Decrase by amount</button>
            <p>{error}</p>
            <p>Last action : {lastAction}</p>
           
        </div>
    )
}
export default Counter;