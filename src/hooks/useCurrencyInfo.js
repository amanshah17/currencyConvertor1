import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {
  const [data, setData] = useState(null);

  useEffect(() => {
    async function getApiData() {
      try {
        const resp = await fetch(
          `https://latest.currency-api.pages.dev/v1/currencies/${currency}.json`
        );

        if (!resp.ok) {
          throw new Error(`HTTP error! Status: ${resp.status}`);
        }

        const val = await resp.json();
        setData(val[currency]); // data for that currency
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
