import { useState } from 'react'

function MyButton() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <p>Button clicks: {count}</p>
      <button type="button" onClick={() => setCount((value) => value + 1)}>
        Add 1
      </button>
      <button type="button" onClick={() => setCount((value) => value - 1)}>
        Subtract 1
      </button>
    </div>
  )
}

export default MyButton
