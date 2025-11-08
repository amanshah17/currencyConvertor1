import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {
  const [data, setData] = useState(null);

  useEffect(() => {
    async function getApiData() {
      try {
        const resp = await fetch(
          `https://latest.currency-api.pages.dev/v1/currencies/usd.json`
        );

        if (!resp.ok) {
          throw new Error(`HTTP error! Status: ${resp.status}`);
        }

        const val = await resp.json();
        // The data is nested like: { usd: { inr: 83.21, eur: 0.91, ... } }
        setData(val[currency]);
      } catch (err) {
        console.error("Error fetching currency data:", err);
        setData(null);
      }
    }

    getApiData();
  }, [currency]);

  return data;
}

export default useCurrencyInfo;
