import { useState } from 'react'
import './App.css'
import FeaturedDevelopers from './FeaturedDevelopers';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <FeaturedDevelopers />
    </>
  )
}

export default App
