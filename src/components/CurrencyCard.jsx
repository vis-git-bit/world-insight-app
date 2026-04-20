import React, { useState } from "react";
import useCurrencyInfo from "../hooks/useCurrencyInfo";
import { TrendingUp, ArrowRight, RefreshCcw } from "lucide-react";

const CurrencyCard = () => {
  const [amount, setAmount] = useState(""); //amount user has typed
  const [converted, setConverted] = useState(""); //coverted value of the output
  const [fromCurrency, setFromCurrency] = useState("INR"); //base currency
  const [toCurrency, setToCurrency] = useState("USD"); //target currency

  const data = useCurrencyInfo(fromCurrency);  //Fetch exchange rates based on fromCurrency

  const convert = () => {
    if (data && data.rates) {   //runs only if data and data-rates exist
      const rate = data.rates[toCurrency];  //get conversion rate from API 
      setConverted((amount * rate).toFixed(2));  //convert value - limit to 2 decimal places
    }
  };

//swapping the currency
  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    setAmount(converted);
    setConverted(amount);
  };

  const currencies = ["USD", "EUR", "GBP", "JPY", "INR", "AUD", "CAD"];

  return (
    <div className="relative z-10 flex flex-col justify-center items-center w-full px-4 animate-[fadeInUp_0.8s_ease-out]">
      
      {/* HEADER */}
      <div className="text-center mb-6">
        <div className="flex justify-center items-center gap-2 mb-2">
          <TrendingUp className="text-sky-300" size={20} />
          <span className="text-sky-100 font-bold tracking-[0.3em] text-[10px] uppercase opacity-70">Intelligence System</span>
        </div>
        <h1 className="text-white text-4xl md:text-5xl font-black tracking-tight">
          Currency <span className="text-sky-300">Converter</span>
        </h1>
      </div>

      {/* CARD */}
      <div className="w-full max-w-lg bg-linear-to-br from-blue-50 to-sky-100 rounded-[2.5rem] overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] border-4 border-white/60">
        
        {/* FROM BOX */}
        <div className="px-8 pt-8 pb-6 flex flex-col items-center">
          <label className="text-[10px] font-black text-blue-900/40 uppercase tracking-[0.2em] mb-3">Input Amount</label>
          <div className="w-full flex items-center gap-3 bg-white p-3 rounded-2xl shadow-inner border border-blue-100">
            <input
              type="number"
              value={amount}  //value comes from state
              onChange={(e) => setAmount(e.target.value)}  //get value and store in state
              placeholder="0.00"
              className="flex-1 text-2xl font-bold outline-none text-center bg-transparent text-blue-900 placeholder-blue-200 min-w-0"
            />
            <select
              value={fromCurrency}  //currently selcted currency
              onChange={(e) => setFromCurrency(e.target.value)}  //get selected from-currency and stored in state 
              className="bg-blue-600 text-white font-bold rounded-xl px-4 py-2.5 outline-none cursor-pointer hover:bg-blue-700 transition-all text-sm min-w-22.5 text-center appearance-none"
            >
              {currencies.map(curr => (
                <option key={curr} value={curr} className="bg-blue-700 text-white">{curr}</option>
              ))}
            </select>
          </div>
        </div>

        {/* SWAP LINE */}
        <div className="relative flex justify-center items-center">
          <div className="absolute inset-x-10 border-t border-dashed border-blue-200/60" />
          <button
            onClick={swapCurrencies}
            className="relative z-10 bg-blue-600 hover:bg-blue-800 text-white p-3 rounded-full shadow-lg transition-transform hover:rotate-180 active:scale-90 border-2 border-sky-50"
          >
            <RefreshCcw size={18} />
          </button>
        </div>

        {/* TO BOX */}
        <div className="px-8 pt-6 pb-8 flex flex-col items-center">
          <label className="text-[10px] font-black text-blue-900/40 uppercase tracking-[0.2em] mb-3">Converted Value</label>
          <div className="w-full flex items-center gap-3 bg-white/40 p-3 rounded-2xl border border-blue-200/50 shadow-sm">
            <input
              type="text"
              value={converted}  //converted amount comes from state
              readOnly  //for only read purpose
              placeholder="0.00"
              className="flex-1 text-2xl font-bold outline-none text-center bg-transparent text-blue-900 min-w-0"
            />
            <select
              value={toCurrency}  //currenctly selected currency for conversion 
              onChange={(e) => setToCurrency(e.target.value)}  //get selected to-currency and stored in state
              className="bg-blue-600 text-white font-bold rounded-xl px-4 py-2.5 outline-none cursor-pointer hover:bg-blue-700 transition-all text-sm min-w-22.5 text-center appearance-none"
            >
              {currencies.map(curr => (
                <option key={curr} value={curr} className="bg-blue-700 text-white">{curr}</option>
              ))}
            </select>
          </div>
        </div>

        {/* SUBMIT */}
        <button
          onClick={convert}
          className="w-full bg-blue-600 hover:bg-blue-900 text-white text-lg font-black py-6 flex items-center justify-center gap-3 transition-all active:scale-95 group border-t-2 border-white/20"
        >
          CONVERT NOW
          <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
        </button>
      </div>

      <style>{`
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
};

export default CurrencyCard;