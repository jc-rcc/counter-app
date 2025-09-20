import React, { useState } from 'react'


export default function App() {
return (
<main className="app-container">
<h1>Simple Counter</h1>
<Counter />
</main>
)
}


function Counter() {
const [count, setCount] = useState(0)


const increment = () => setCount((c) => c + 1)
const decrement = () => setCount((c) => Math.max(0, c - 1))
const reset = () => setCount(0)


return (
<div className="counter-card">
<div className="display" aria-live="polite">{count}</div>


<div className="controls">
<button
className="btn"
onClick={decrement}
aria-label="Decrement"
disabled={count === 0}
>
-
</button>


<button className="btn" onClick={increment} aria-label="Increment">+</button>


<button className="btn reset" onClick={reset}>Reset</button>
</div>
</div>
)
}