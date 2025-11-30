import React, { useState } from "react";
import InputBox from "./componant/InputBox";
import useCurrencyInfo from "./hooks/useCurrencyInfo";

const App = () => {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convertedAmount, setConvertedAmount] = useState(0);

  const currencyInfo = useCurrencyInfo(from);
  const options = Object.keys(currencyInfo || {});

  const swap = () => {
    const prevFrom = from;
    const prevAmount = amount;

    setFrom(to);
    setTo(prevFrom);

    setAmount(convertedAmount);
    setConvertedAmount(prevAmount);
  };

  const convert = () => {
    if (!currencyInfo || !currencyInfo[to] || amount <= 0) return;

    const rate = currencyInfo[to];
    const result = Number((amount * rate).toFixed(2));

    setConvertedAmount(result);
  };

  return (
    <div
      className="w-full h-screen flex justify-center items-center bg-cover bg-no-repeat"
      style={{
        backgroundImage: `url('https://images.pexels.com/photos/6770845/pexels-photo-6770845.jpeg')`,
      }}
    >
      <div className="w-full max-w-md mx-auto border border-gray-300 rounded-lg p-6 backdrop-blur-sm bg-white/40 shadow-xl">
        <h1 className="text-2xl font-semibold text-center text-blue-700 mb-4">
          💱 Currency Converter
        </h1>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            convert();
          }}
        >
          <div className="w-full mb-3">
            <InputBox
              label="From"
              amount={amount}
              currencyOptions={options}
              onAmountChange={setAmount}
              onCurrencyChange={setFrom}
              selectCurrency={from}
            />
          </div>

          <div className="relative w-full h-0.5 my-2">
            <button
              type="button"
              onClick={swap}
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-3 py-1 text-sm hover:bg-blue-700 transition"
            >
              Swap
            </button>
          </div>

          <div className="w-full mt-3 mb-5">
            <InputBox
              label="To"
              amount={convertedAmount}
              currencyOptions={options}
              onCurrencyChange={setTo}
              selectCurrency={to}
              amountDisable
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-medium px-4 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Convert
          </button>

          {convertedAmount !== 0 && (
            <p className="text-center mt-4 text-lg text-gray-800 font-semibold">
              {amount} {from.toUpperCase()} = {convertedAmount}{" "}
              {to.toUpperCase()}
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default App;
