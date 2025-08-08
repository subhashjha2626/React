import { useState } from "react"

function counter(){
    
    const{value, setValue} = useState(0)

function inc(){
    setValue(value+1)

}
function dec(){
    setValue(value-1)

}

return(
    <>
         <h1>Counter Application</h1>

         <p>{value}</p>
         <button onClick={() => inc()}>Increment</button>
         <button onClick={() => dec()}>Decrement</button>

    </>
)

}
export default counter