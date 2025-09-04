import { useEffect, useState } from "react";

export default function App() {
  const [inputCurrency, setInputCurrency] = useState(1);
  const [from, setFrom] = useState("EUR");
  const [to, setTo] = useState("USD");
  const [output, setOutput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(
    function () {
      async function ConvertCurrency() {
        setIsLoading(true);
        const res = await fetch(
          `https://api.frankfurter.app/latest?amount=${inputCurrency}&from=${from}&to=${to}`
        );
        const data = await res.json();
        setOutput(data.rates[to]);
        setIsLoading(false);
      }
      if (from === to) return setOutput(inputCurrency);
      ConvertCurrency();
    },
    [inputCurrency, from, to]
  );

  return (
    <div>
      <input
        type="text"
        value={inputCurrency}
        onChange={(e) => setInputCurrency(Number(e.target.value))}
        disabled={isLoading}
      />
      <select
        value={from}
        onChange={(e) => setFrom(e.target.value)}
        disabled={isLoading}
      >
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="CAD">CAD</option>
        <option value="INR">INR</option>
      </select>
      <select
        value={to}
        onChange={(e) => setTo(e.target.value)}
        disabled={isLoading}
      >
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="CAD">CAD</option>
        <option value="INR">INR</option>
      </select>
      <p>
        {output} {to}
      </p>
    </div>
  );
}

// function Loader() {
//   return <p>Loading...</p>
// }
