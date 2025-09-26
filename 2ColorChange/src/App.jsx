import { useState } from 'react'
import './App.css'

function App() {
  const [color, setColor] = useState("pink");

  return (
    <div className="w-full h-screen duration-200" style={{ backgroundColor: color }}>
      {/* Button container centered at bottom */}
      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2">
        <div className="flex gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl">
          <button
            className="outline-none px-4 py-2 rounded-full text-white"
            style={{ backgroundColor: "red" }}
            onClick={() => setColor("red")}
          >
            Red
          </button>
          <button
            className="outline-none px-4 py-2 rounded-full text-white"
            style={{ backgroundColor: "blue" }}
            onClick={() => setColor("blue")}
          >
            Blue
          </button>
          <button
            className="outline-none px-4 py-2 rounded-full text-white"
            style={{ backgroundColor: "green" }}
            onClick={() => setColor("green")}
          >
            Green
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
