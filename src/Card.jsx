import { useState } from 'react';
import './card.css';

function Card(){
  const [pincode, setPincode] = useState('');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async() => {
    if (!pincode.trim()) {
      setError('Please enter a PIN code');
      return;
    }
    setLoading(true);
    setError('');
    try {
      let res = await fetch(`https://api.postalpincode.in/pincode/${pincode}`);
      let result = await res.json();
      if (result[0].Status === 'Error') {
        setError('Invalid PIN code or no data found');
        setData([]);
      } else {
        setData(result[0].PostOffice);
      }
    } catch (err) {
      setError('Failed to fetch data. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="card-container">
      <div className="search-card">
        <input
          type="text"
          placeholder="Enter PIN Code"
          value={pincode}
          onChange={e => setPincode(e.target.value)}
          className="search-input"
        />
        <button onClick={handleSearch} className="search-button" disabled={loading}>
          {loading ? 'Searching...' : 'Search'}
        </button>
        {error && <p className="error">{error}</p>}
      </div>

      <div className="results">
        {data?.map((item, index) => (
          <div key={index} className="result-card">
            <h3>{item.Name}</h3>
            <div className="result-details">
              <p><strong>Division:</strong> {item.Division}</p>
              <p><strong>Block:</strong> {item.Block}</p>
              <p><strong>State:</strong> {item.State}</p>
              <p><strong>District:</strong> {item.District}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Card;
