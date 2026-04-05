import { useState, useEffect } from 'react';
import axios from 'axios';

export const useCurrency = (baseCurrency = 'INR') => {
  const [rates, setRates] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRates = async () => {
      try {
        setLoading(true);
        // Using Exchangerate API (No API Key required for basic public usage on this endpoint)
        const response = await axios.get(`https://api.exchangerate-api.com/v4/latest/${baseCurrency}`);
        setRates(response.data.rates);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch currency rates');
        setLoading(false);
      }
    };

    fetchRates();
  }, [baseCurrency]);

  const convert = (amount, toCurrency) => {
    if (!rates || !rates[toCurrency]) return amount;
    return (amount * rates[toCurrency]).toFixed(2);
  };

  return { rates, convert, loading, error };
};
