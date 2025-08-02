
import React, { useState } from 'react';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    make: '',
    model: '',
    year: '',
    engine: '',
    fuel: ''
  });
  const [result, setResult] = useState(null);
  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    const crsp = 5800000;
    const yearDiff = 2025 - parseInt(formData.year);
    const depreciation = Math.min(yearDiff * 0.05, 0.40);
    const dcrsp = crsp * (1 - depreciation);
    const importDuty = dcrsp * 0.25;
    let exciseRate = 0.0;
    if (formData.fuel.toLowerCase() === 'petrol') {
      exciseRate = parseInt(formData.engine) <= 1500 ? 0.25 : 0.30;
    } else if (formData.fuel.toLowerCase() === 'diesel') {
      exciseRate = parseInt(formData.engine) <= 1500 ? 0.30 : 0.35;
    }
    const excise = (dcrsp + importDuty) * exciseRate;
    const vat = (dcrsp + importDuty + excise) * 0.16;
    const idf = Math.max(dcrsp * 0.02, 5000);
    const rdl = dcrsp * 0.015;
    const total = importDuty + excise + vat + idf + rdl;
    setResult({ dcrsp, importDuty, excise, vat, idf, rdl, total });
  };
  return (
    <div className="container">
      <h1>ImportTaxKE - Used Car Tax Estimator</h1>
      <form onSubmit={handleSubmit}>
        <input name="make" placeholder="Make" onChange={handleChange} />
        <input name="model" placeholder="Model" onChange={handleChange} />
        <input name="year" placeholder="Year of Manufacture" onChange={handleChange} />
        <input name="engine" placeholder="Engine Capacity (cc)" onChange={handleChange} />
        <select name="fuel" onChange={handleChange}>
          <option value="">Select Fuel</option>
          <option value="Petrol">Petrol</option>
          <option value="Diesel">Diesel</option>
          <option value="Electric">Electric</option>
        </select>
        <button type="submit">Calculate</button>
      </form>
      {result && (
        <div className="results">
          <p>Depreciated CRSP: KES {result.dcrsp.toFixed(2)}</p>
          <p>Import Duty: KES {result.importDuty.toFixed(2)}</p>
          <p>Excise Duty: KES {result.excise.toFixed(2)}</p>
          <p>VAT: KES {result.vat.toFixed(2)}</p>
          <p>IDF: KES {result.idf.toFixed(2)}</p>
          <p>RDL: KES {result.rdl.toFixed(2)}</p>
          <h3>Total Tax: KES {result.total.toFixed(2)}</h3>
        </div>
      )}
    </div>
  );
}

export default App;
