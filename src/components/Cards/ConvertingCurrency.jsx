import React from 'react';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, ArrowRight } from 'lucide-react';

// receive baseCurrency as prop with default value 'INR'
const CurrencyConverterCard = ({ baseCurrency = 'INR' }) => {
  const navigate = useNavigate();
  return (
    <div className="group rounded-[2.5rem] p-8 shadow-2xl transition-all duration-300 hover:scale-[1.05] bg-linear-to-br from-blue-100 to-sky-200 border-2 border-white">
      <div className="bg-blue-600 w-fit p-4 rounded-2xl mb-6 shadow-lg">
        <TrendingUp size={32} className="text-white" />
      </div>
      <h2 className="text-2xl font-bold text-blue-900 mb-2">Currency Converter</h2>
      <p className="text-blue-700 font-medium mb-6">Convert INR, USD, EUR instantly with live rates.</p>
      
      <div className="bg-white/50 px-4 py-2 rounded-xl mb-8 border border-blue-300 w-fit">
        <span className="text-xs font-black text-blue-800 uppercase tracking-widest">Base: {baseCurrency}</span>
      </div>

      <button
        className="w-full bg-blue-600 hover:bg-blue-800 text-white font-bold rounded-2xl py-4 flex items-center justify-center gap-2 shadow-lg cursor-pointer transition-colors"
        onClick={() => navigate('/currency')}
      >
        Open Converter <ArrowRight size={20} />
      </button>
    </div>
  );
}

export default CurrencyConverterCard;