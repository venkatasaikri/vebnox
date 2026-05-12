// frontend/src/pages/Competitors.jsx
import { useState, useEffect } from 'react';
import useBusinessStore from '../store/useBusinessStore';
import useCompetitorStore from '../store/useCompetitorStore';
import { Map, Star, Users, Plus, Trash2, Trophy } from 'lucide-react';

export default function Competitors() {
  const { businesses, fetchBusinesses } = useBusinessStore();
  const { competitors, fetchCompetitors, addCompetitor, deleteCompetitor } = useCompetitorStore();
  
  const [selectedBusiness, setSelectedBusiness] = useState('');
  const [formData, setFormData] = useState({ name: '', rating: '', reviewCount: '' });

  useEffect(() => {
    fetchBusinesses();
  }, []);

  useEffect(() => {
    if (businesses.length > 0 && !selectedBusiness) {
      setSelectedBusiness(businesses[0]._id);
    }
  }, [businesses]);

  useEffect(() => {
    if (selectedBusiness) {
      fetchCompetitors(selectedBusiness);
    }
  }, [selectedBusiness]);

  const activeBusiness = businesses.find(b => b._id === selectedBusiness);

  const handleAddCompetitor = (e) => {
    e.preventDefault();
    if (!selectedBusiness) return;
    addCompetitor(selectedBusiness, formData);
    setFormData({ name: '', rating: '', reviewCount: '' });
  };

  if (businesses.length === 0) return <div className="p-8">Please add a business first.</div>;

  return (
    <div className="max-w-5xl mx-auto pb-12">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <Map size={28} className="text-purple-600" />
            Competitor Tracking
          </h1>
          <p className="text-gray-500">Compare your Google Maps metrics against local rivals.</p>
        </div>
        
        <select 
          className="p-2 border border-gray-300 rounded-lg bg-white shadow-sm"
          value={selectedBusiness}
          onChange={(e) => setSelectedBusiness(e.target.value)}
        >
          {businesses.map(b => (
            <option key={b._id} value={b._id}>{b.name}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* ADD COMPETITOR FORM */}
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm h-fit lg:col-span-1">
          <h3 className="text-lg font-semibold mb-4">Add Competitor</h3>
          <form onSubmit={handleAddCompetitor} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Business Name</label>
              <input 
                type="text" 
                placeholder="e.g. Joe's Plumbing" 
                required
                className="w-full p-2 border border-gray-300 rounded focus:ring-purple-500"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                  <Star size={14}/> Rating
                </label>
                <input 
                  type="number" 
                  step="0.1"
                  min="1" max="5"
                  placeholder="4.8" 
                  required
                  className="w-full p-2 border border-gray-300 rounded focus:ring-purple-500"
                  value={formData.rating}
                  onChange={(e) => setFormData({...formData, rating: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                  <Users size={14}/> Reviews
                </label>
                <input 
                  type="number" 
                  placeholder="150" 
                  required
                  className="w-full p-2 border border-gray-300 rounded focus:ring-purple-500"
                  value={formData.reviewCount}
                  onChange={(e) => setFormData({...formData, reviewCount: e.target.value})}
                />
              </div>
            </div>
            <button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded flex justify-center items-center gap-2">
              <Plus size={18} /> Add to Tracker
            </button>
          </form>
        </div>

        {/* COMPARISON BOARD */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Trophy size={20} className="text-yellow-500" /> Leaderboard
          </h3>

          {/* User's Business (Always Pinned at Top or Highlighted) */}
          {activeBusiness && (
            <div className="bg-blue-50 p-5 rounded-lg border border-blue-200 shadow-sm flex items-center justify-between gap-4">
              <div className="flex-1">
                <span className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-1 block">Your Business</span>
                <h4 className="font-semibold text-lg text-gray-800">{activeBusiness.name}</h4>
              </div>
              <div className="text-center px-4">
                <span className="block text-xs font-semibold text-gray-500 uppercase">Rating</span>
                <span className="text-xl font-bold text-gray-800 flex items-center gap-1 justify-center">
                  {activeBusiness.metrics?.averageRating || '0.0'} <Star size={16} className="text-yellow-500 fill-yellow-500"/>
                </span>
              </div>
              <div className="text-center px-4 border-l border-blue-200">
                <span className="block text-xs font-semibold text-gray-500 uppercase">Reviews</span>
                <span className="text-xl font-bold text-gray-800">{activeBusiness.metrics?.reviewCount || 0}</span>
              </div>
              <div className="w-10"></div> {/* Spacer to align with delete button below */}
            </div>
          )}

          {/* Competitors List */}
          {competitors.length === 0 ? (
            <div className="bg-white p-8 rounded-lg border border-gray-200 shadow-sm text-center text-gray-500">
              No competitors tracked yet. Add your top local rivals!
            </div>
          ) : (
            competitors.map(comp => (
              <div key={comp._id} className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm flex items-center justify-between gap-4">
                <div className="flex-1">
                  <h4 className="font-medium text-lg text-gray-800">{comp.name}</h4>
                </div>
                <div className="text-center px-4">
                  <span className="text-lg font-bold text-gray-800 flex items-center gap-1 justify-center">
                    {comp.rating} <Star size={14} className="text-yellow-500 fill-yellow-500"/>
                  </span>
                </div>
                <div className="text-center px-4 border-l border-gray-100">
                  <span className="text-lg font-bold text-gray-800">{comp.reviewCount}</span>
                </div>
                <button 
                  onClick={() => deleteCompetitor(comp._id)}
                  className="text-gray-400 hover:text-red-500 p-2 transition-colors w-10 flex justify-center"
                  title="Remove Competitor"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}