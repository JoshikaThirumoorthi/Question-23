import React, { useState } from 'react';
import './App.css';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [playerInfo, setPlayerInfo] = useState({
    name: 'Player Name',
    sport: 'Sport Type',
    score: '0',
    image: 'https://media.istockphoto.com/id/2151669184/vector/vector-flat-illustration-in-grayscale-avatar-user-profile-person-icon-gender-neutral.jpg?s=612x612&w=0&k=20&c=UEa7oHoOL30ynvmJzSCIPrwwopJdfqzBs0q69ezQoM8='
  });

  const [formData, setFormData] = useState({
    name: '',
    sport: '',
    score: '',
    image: ''
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Player name is required';
    if (!formData.sport.trim()) newErrors.sport = 'Sport type is required';
    
    if (!formData.score.toString().trim()) {
      newErrors.score = 'Score/Statistics is required';
    } else if (isNaN(formData.score) || Number(formData.score) < 0) {
      newErrors.score = 'Must be a valid positive number';
    }

    if (!formData.image.trim()) {
      newErrors.image = 'Image URL is required';
    } else if (!/^https?:\/\//i.test(formData.image.trim())) {
      newErrors.image = 'Must be a valid URL (http/https)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setPlayerInfo({
        name: formData.name.trim(),
        sport: formData.sport.trim(),
        score: formData.score.trim(),
        image: formData.image.trim()
      });
      setIsModalOpen(false);
      setFormData({ name: '', sport: '', score: '', image: '' });
    }
  };

  return (
    <div className="container">
      

      {/* Player Card Display */}
      <div className="player-card">
        <img 
          src={playerInfo.image} 
          alt={`${playerInfo.name}'s profile`} 
          className="player-image" 
        />
        <div className="player-details">
          <h2>{playerInfo.name}</h2>
          <h4>{playerInfo.sport}</h4>
          <div className="player-stats">
            <span className="stat-label">Score/Statistics:</span>
            <span className="stat-value">{playerInfo.score}</span>
          </div>
        </div>
      </div>
      <button className="primary-btn" onClick={() => setIsModalOpen(true)}>
        Create Player Card
      </button>


      {/* Modal Overlay and Form */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <span className="close-btn" onClick={() => setIsModalOpen(false)}>&times;</span>
            <h2>Enter Player Details</h2>
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="name">Player Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g. MS Dhoni"
                />
                {errors.name && <span className="error-text">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="sport">Sport Type</label>
                <input
                  type="text"
                  id="sport"
                  name="sport"
                  value={formData.sport}
                  onChange={handleInputChange}
                  placeholder="e.g. Cricket"
                />
                {errors.sport && <span className="error-text">{errors.sport}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="score">Score/Statistics</label>
                <input
                  type="number"
                  id="score"
                  name="score"
                  value={formData.score}
                  onChange={handleInputChange}
                  placeholder="e.g. 17,805"
                />
                {errors.score && <span className="error-text">{errors.score}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="image">Image URL</label>
                <input
                  type="text"
                  id="image"
                  name="image"
                  value={formData.image}
                  onChange={handleInputChange}
                  placeholder="https://example.com/image.png"
                />
                {errors.image && <span className="error-text">{errors.image}</span>}
              </div>

              <button type="submit" className="submit-btn">Generate Card</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
