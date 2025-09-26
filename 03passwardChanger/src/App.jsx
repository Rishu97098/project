import { useCallback, useEffect, useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [length, setLength] = useState(6)
  const [number, setNumber] = useState(false)
  const [charactor, setCharactor] = useState(false)
  const [pasword, setPassword] = useState(null)

  const generatePassword =  useCallback(() => {
    let char = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
    let pass = ""
    if (number) {
      char += "0123456789"
    }
    if (charactor) {
      char += "!@#$%^&*()_+~`|}{[]:;?><,./-="
    }
    for (let i = 1; i <=length; i++) {
      let pas = Math.floor(Math.random() * char.length + 1)
      pass += char.charAt(pas);
      setPassword(pass);  
    }
  },[length, number, charactor,setPassword]);
  
useEffect(() => { generatePassword()}, [generatePassword,length, number, charactor]);

const passwordRef=useRef(null); 
const passwordCopyToClipboard = useCallback(() => {
  passwordRef.current?.select();
  window.navigator.clipboard.writeText(pasword);
  alert("copied the text: " + pasword);
},[pasword]);
  
  return (
    <div className="container mt-5 p-4 bg-light border rounded shadow-lg ">
      <h1 className="text-center text-primary">Passward Generator</h1>
      <div className="mb-3 d-flex flex-row">
        <input type="text" className="form-control" value={pasword} ref={passwordRef}/>
        <button class="btn btn-primary " type="submit"
          onClick={passwordCopyToClipboard} 
        >Copy</button>
      </div>
      <div className="d-flex  mt-2 gap-3 ">
        
        <input
          type="range" 
          className="form-range w-25" 
          id="lengthRange"
          min={8} 
          max={20}
          value={length}
          onChange={(e) => setLength(e.target.value)}
        />
        <label className="form-label">password length:{length}</label>
        <input
          type='checkbox'
          onChange={() => setNumber((prev) => !prev)}
        />
        <label className="form-label">Number</label>

        <input
          type='checkbox'
          onChange={() => setCharactor((prev) => !prev)}
        />
        <label className="form-label">Chractor</label>
      </div>
      <button className="btn btn-success mt-3 w-100"
        onClick={generatePassword}
      >Reenerate Password</button>
    </div>
  )
}

export default App;

