import React, { useState } from 'react';
import { MapPin, Calendar, Users, Wallet, Compass, Sparkles, Copy, ExternalLink, ArrowLeft, Check, Navigation } from 'lucide-react';
import './index.css';

function App() {
  const [step, setStep] = useState('form');
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    destination: '',
    duration: '3',
    travelers: 'couple',
    budget: 'moderate',
    interests: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.destination) return;
    
    setStep('loading');
    setTimeout(() => {
      setStep('results');
    }, 1800); // Fake a loading delay for the "AI" feeling
  };

  const handleBack = () => {
    setStep('form');
  };

  const generatePrompt = () => {
    return `Act as an expert travel agent. Please create a highly detailed, day-by-day travel itinerary for ${formData.destination}.
    
Details:
- Duration: ${formData.duration} days
- Group Type: ${formData.travelers}
- Budget: ${formData.budget}
- Interests & Preferences: ${formData.interests || 'A mix of top attractions and hidden gems.'}

Please include:
1. Morning, afternoon, and evening activities for each day.
2. Recommended restaurants for meals matching the budget.
3. Logistics and travel tips for getting around.
4. Any cultural norms or essential advice for this destination.`;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatePrompt());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <div className="bg-blob-1"></div>
      <div className="bg-blob-2"></div>
      
      <div className="app-container">
        <header className="header">
          <h1>WanderMind AI</h1>
          <p>Your intelligent, seamless travel planner using ChatGPT & Maps</p>
        </header>

        <main className="glass-panel">
          {step === 'form' && (
            <form onSubmit={handleSubmit} className="form-grid">
              <div className="form-group full-width">
                <label className="form-label">
                  <MapPin size={16} className="inline mr-1 mb-1" /> Destination
                </label>
                <input 
                  type="text" 
                  name="destination"
                  required
                  placeholder="e.g. Tokyo, Japan" 
                  className="form-input" 
                  value={formData.destination}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  <Calendar size={16} className="inline mr-1 mb-1" /> Duration (Days)
                </label>
                <input 
                  type="number" 
                  name="duration"
                  min="1"
                  max="30"
                  className="form-input" 
                  value={formData.duration}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  <Users size={16} className="inline mr-1 mb-1" /> Travelers
                </label>
                <select name="travelers" className="form-select" value={formData.travelers} onChange={handleChange}>
                  <option value="solo">Solo</option>
                  <option value="couple">Couple</option>
                  <option value="family (with kids)">Family</option>
                  <option value="group of friends">Friends Group</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">
                  <Wallet size={16} className="inline mr-1 mb-1" /> Budget
                </label>
                <select name="budget" className="form-select" value={formData.budget} onChange={handleChange}>
                  <option value="budget">Budget-Friendly</option>
                  <option value="moderate">Moderate</option>
                  <option value="luxury">Luxury</option>
                </select>
              </div>

              <div className="form-group full-width">
                <label className="form-label">
                  <Compass size={16} className="inline mr-1 mb-1" /> Specific Interests (Optional)
                </label>
                <textarea 
                  name="interests"
                  placeholder="e.g. Art museums, local street food, hiking..."
                  className="form-textarea"
                  value={formData.interests}
                  onChange={handleChange}
                ></textarea>
              </div>

              <div className="form-group full-width">
                <button type="submit" className="btn btn-primary">
                  <Sparkles size={20} /> Generate AI Toolkit
                </button>
              </div>
            </form>
          )}

          {step === 'loading' && (
            <div className="loader-container">
              <div className="spinner"></div>
              <div className="loader-text">Crafting your perfect toolkit...</div>
            </div>
          )}

          {step === 'results' && (
            <div className="results-container">
              <button className="btn btn-outline back-btn" onClick={handleBack}>
                <ArrowLeft size={18} /> Back to Planner
              </button>

              <div className="results-grid">
                
                {/* ChatGPT Card */}
                <div className="result-card">
                  <div className="result-card-header">
                    <Sparkles size={24} className="result-card-icon" />
                    <h3>ChatGPT Prompt</h3>
                  </div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                    Copy this highly optimized prompt and paste it into ChatGPT to get your full day-by-day itinerary.
                  </p>
                  
                  <div className="prompt-box">
                    {generatePrompt()}
                  </div>

                  <div className="action-buttons">
                    <button 
                      onClick={handleCopy} 
                      className={`btn ${copied ? 'btn-success' : 'btn-outline'}`}
                    >
                      {copied ? <><Check size={18} /> Copied!</> : <><Copy size={18} /> Copy Prompt</>}
                    </button>
                    <a 
                      href="https://chatgpt.com/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="btn btn-outline"
                      style={{ textDecoration: 'none' }}
                    >
                      <ExternalLink size={18} /> Open ChatGPT
                    </a>
                  </div>
                </div>

                {/* Google Maps Card */}
                <div className="result-card">
                  <div className="result-card-header">
                    <Navigation size={24} className="result-card-icon" style={{ color: 'var(--secondary-accent)' }} />
                    <h3>Explore Map</h3>
                  </div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                    Familiarize yourself with {formData.destination} directly without leaving the app.
                  </p>

                  <div className="map-container">
                    <iframe
                      className="map-iframe"
                      src={`https://maps.google.com/maps?q=${encodeURIComponent(formData.destination)}&t=&z=12&ie=UTF8&iwloc=&output=embed`}
                      allowFullScreen
                    ></iframe>
                  </div>

                  <div className="action-buttons">
                    <a 
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(formData.destination)}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="btn btn-outline"
                      style={{ textDecoration: 'none', width: '100%' }}
                    >
                      <ExternalLink size={18} /> Open in Google Maps
                    </a>
                  </div>
                </div>

              </div>
            </div>
          )}
        </main>
      </div>
    </>
  );
}

export default App;
