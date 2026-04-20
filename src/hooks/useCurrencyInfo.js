import { useState, useEffect } from "react";

// this is the custom hook with input currency 
function useCurrencyInfo(currency) {
   const [data, setData] = useState(null);  // state to store API response and update data

    useEffect(() => {

        if (!currency) return;    // prevent API call if currency is empty

        fetch(`https://api.frankfurter.dev/v1/latest?base=${currency}`)
            .then((res) => res.json())  //convert response to json
            .then((res) => setData(res))  // store API response in state
         }, [currency]); // run again whenever currency changes

    return data;  //return so component can use it 
}

export default useCurrencyInfo;