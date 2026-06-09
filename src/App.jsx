import React, { useState } from 'react'
import ThemeButton from "./components/ThemeButton.jsx"
import Card from './components/Card.jsx'
import {StringContext} from "./StringContext.jsx"

const App = () => {

  const [str, setStr] = useState("");
  const [length, setLength] = useState(0);
  const [gen, setGen] = useState(false);

  const [controls, setControls] = useState([
          {
              checked: false,
              text: "UPPERCASE"
          },
          {
              checked: false,
              text: "lowercase"
          },
          {
              checked: false,
              text: "Include Numbers"
          },
          {
              checked: false,
              text: "Special Character"
          }
      ])

  return (
      <StringContext.Provider value={{str, setStr, length, setLength, controls, setControls, gen, setGen}}>
        <ThemeButton />
        <Card />
      </StringContext.Provider>
  )
}

export default App
