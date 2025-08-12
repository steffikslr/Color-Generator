import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [color, setColor] = useState(null);

  function changeColor(colorType){
    // Check which button was clicked rgb or hex color
    if (colorType === 'hex'){
      setColor(createHex());
    }
    else if (colorType === 'rgb'){
      setColor(createRGB());
    }
  }

  function createRGB(){
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);

    return `rgb(${r},${g},${b})`
  }

  function createHex(){
    const chars = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "A", "B", "C", "D", "E", "F"];
    let hexVariable = "";
    for (let i = 0; i < 6; i++){
      hexVariable = hexVariable + chars[Math.floor(Math.random() * chars.length)];
    }
    
    return "#"+ hexVariable
  }

  return (
    <div className='container' style={{backgroundColor: color}}>
      <h1>Generate color</h1>
      <div className='button-container'>
        <button onClick={() => changeColor('rgb')}>RGB Color</button>
        <button onClick={() => changeColor('hex')}>Hex Color</button>
      </div>
      <p className='created-color'>{color}</p>
    </div>
    
  )
}

export default App
