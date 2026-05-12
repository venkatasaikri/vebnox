// frontend/src/pages/BusinessProfile.jsx
import { useState, useEffect } from 'react';
import useBusinessStore from '../store/useBusinessStore';
import { Store, MapPin, Link as LinkIcon, Trash2 } from 'lucide-react';
import './BusinessProfile.css'; // We will create this next

export default function BusinessProfile() {
  const { businesses, fetchBusinesses, addBusiness, deleteBusiness, isLoading } = useBusinessStore();
  
  // Form State
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    googleMapsLink: '',
    keywords: ''
  });

  useEffect(() => {
    fetchBusinesses();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await addBusiness(formData);
    if (success) {
      setShowForm(false);
      setFormData({ name: '', location: '', googleMapsLink: '', keywords: '' });
    }
  };

  return (
    <div className="business-page">
      <div className="header-section">
        <div>
          <h1 className="text-2xl font-bold">Business Profiles</h1>
          <p className="text-gray-500 mt-1">Manage your connected Google Maps locations.</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)} 
          className="btn-primary"
        >
          {showForm ? 'Cancel' : '+ Add Business'}
        </button>
      </div>

      {showForm && (
        <div className="add-business-card">
          <h3 className="text-lg font-semibold mb-4">Add a New Location</h3>
          <form onSubmit={handleSubmit} className="business-form">
            <div className="form-group">
              <label>Business Name</label>
              <input 
                type="text" 
                required 
                value={formData.name} 
                onChange={e => setFormData({...formData, name: e.target.value})} 
                placeholder="e.g., Joe's Plumbing"
              />
            </div>
            <div className="form-group">
              <label>Location / City</label>
              <input 
                type="text" 
                required 
                value={formData.location} 
                onChange={e => setFormData({...formData, location: e.target.value})} 
                placeholder="e.g., Austin, TX"
              />
            </div>
            <div className="form-group">
              <label>Google Maps Link</label>
              <input 
                type="url" 
                required 
                value={formData.googleMapsLink} 
                onChange={e => setFormData({...formData, googleMapsLink: e.target.value})} 
                placeholder="https://maps.google.com/..."
              />
            </div>
            <div className="form-group">
              <label>Target Keywords (comma separated)</label>
              <input 
                type="text" 
                value={formData.keywords} 
                onChange={e => setFormData({...formData, keywords: e.target.value})} 
                placeholder="plumber, emergency repair, drain cleaning"
              />
            </div>
            <button type="submit" className="btn-primary mt-4" disabled={isLoading}>
              {isLoading ? 'Saving...' : 'Save Profile'}
            </button>
          </form>
        </div>
      )}

      <div className="business-grid mt-8">
        {businesses.length === 0 && !isLoading && (
          <div className="empty-state">No businesses connected yet. Add one to get started!</div>
        )}
        
        {businesses.map((business) => (
          <div key={business._id} className="business-card">
            <div className="card-header">
              <h3 className="font-semibold text-lg flex items-center gap-2">
                <Store size={20} className="text-blue-600" />
                {business.name}
              </h3>
              <button 
                onClick={() => deleteBusiness(business._id)}
                className="delete-btn"
                title="Remove Business"
              >
                <Trash2 size={18} />
              </button>
            </div>
            
            <div className="card-body mt-4 space-y-3 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <MapPin size={16} /> {business.location}
              </div>
              <div className="flex items-center gap-2">
                <LinkIcon size={16} /> 
                <a href={business.googleMapsLink} target="_blank" rel="noreferrer" className="text-blue-500 hover:underline truncate">
                  View on Maps
                </a>
              </div>
              
              {business.keywords && business.keywords.length > 0 && (
                <div className="mt-4 pt-4 border-t">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2">Keywords</span>
                  <div className="flex flex-wrap gap-2">
                    {business.keywords.map((kw, i) => (
                      <span key={i} className="keyword-tag">{kw}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}