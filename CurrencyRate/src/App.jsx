import { useState } from 'react'
import './App.css'
import InputBox from './components/InputBox.jsx'
import useCurrencyInfo  from './hooks/useCurrencyInfo.js'

import im1 from './assets/images/back.jpg'
import im2 from './assets/images/cur.png'

function App() {
  const [amount, setAmount] = useState(0)
  const [from, setFrom] = useState("usd")
  const [to, setTo] = useState("inr")
  const [convertedAmount, setConvertedAmount] = useState(0)

  const currencyInfo = useCurrencyInfo(from)
  const options = Object.keys(currencyInfo)

  const swap = () => {
    setFrom(to)
    setTo(from)
    setConvertedAmount(0)
    setAmount(0)
  }

  const convert = () => {
    setConvertedAmount(amount * currencyInfo[to])
  }

  return (
    <div
      className="w-screen h-screen flex justify-center items-center gap-8 bg-cover bg-center px-4"
      style={{ backgroundImage: `url(${im1})` }}
    >
      {/* Left Image Box */}
      <div
        className="w-1/2 h-1/2 rounded-3xl shadow-2xl bg-cover bg-center grid place-items-center"
        style={{ backgroundImage: `url(${im2})` }}
      >
        <h1 className="text-green-500">Currency Converter</h1>
      </div>

      {/* Right Transparent Box */}
      <div
        className="w-1/2 h-1/2 bg-white/40 backdrop-blur-sm rounded-3xl shadow-xl shadow-blue-500/50 flex justify-center items-center"
      >
        <form className="w-3/4 space-y-4">
          {/* From Input */}
          <InputBox
            label="From"
            amount={amount}
            currencyOptions={options}
            onCurrencyChange={(currency) => setAmount(amount)}
            selectCurrency={from}
            onAmountChange={(amount) => setAmount(amount)}
          />

          {/* Swap Button */}
          <div className="flex justify-center">
            <button
              type="button"
              className="bg-blue-600 text-white px-4 py-2 rounded-full border-2 border-white shadow-lg hover:bg-blue-700"
              onClick={swap}
            >
              Swap
            </button>
          </div>

          {/* To Input */}
          <InputBox
            label="To"
            amount={convertedAmount}
            currencyOptions={options}
            onCurrencyChange={(currency) => setTo(currency)}
            selectCurrency={from}
            amountDisable
          />

          {/* Convert Button */}
          <button
            type="button"
            className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700"
            onClick={convert}
          >
            Convert
          </button>
        </form>
      </div>

    </div>
  )
}

export default App
