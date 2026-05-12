// frontend/src/pages/RankTracker.jsx
import { useState, useEffect } from 'react';
import useBusinessStore from '../store/useBusinessStore';
import useRankStore from '../store/useRankStore';
import { TrendingUp, Plus, MapPin, Search, ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';

export default function RankTracker() {
  const { businesses, fetchBusinesses } = useBusinessStore();
  const { keywords, fetchKeywords, addKeyword, addRankEntry } = useRankStore();
  
  const [selectedBusiness, setSelectedBusiness] = useState('');
  const [newKeyword, setNewKeyword] = useState('');
  const [newLocation, setNewLocation] = useState('');
  
  // Local state for rank inputs so we can update multiple at once
  const [rankInputs, setRankInputs] = useState({});

  useEffect(() => {
    fetchBusinesses();
  }, []);

  useEffect(() => {
    if (businesses.length > 0 && !selectedBusiness) {
      setSelectedBusiness(businesses[0]._id);
    }
  }, [businesses]);

  // Fetch keywords whenever the selected business changes
  useEffect(() => {
    if (selectedBusiness) {
      fetchKeywords(selectedBusiness);
    }
  }, [selectedBusiness]);

  const handleAddKeyword = (e) => {
    e.preventDefault();
    if (!newKeyword || !newLocation || !selectedBusiness) return;
    addKeyword(selectedBusiness, newKeyword, newLocation);
    setNewKeyword('');
    // Keep location as they might want to add multiple keywords for the same city
  };

  const handleUpdateRank = (keywordId) => {
    const rank = rankInputs[keywordId];
    if (!rank || rank < 1) return;
    addRankEntry(keywordId, rank);
    setRankInputs({ ...rankInputs, [keywordId]: '' }); // Clear input
  };

  // Helper to determine trend
  const getTrend = (history) => {
    if (history.length < 2) return <Minus size={16} className="text-gray-400" />;
    const current = history[history.length - 1].rank;
    const previous = history[history.length - 2].rank;
    
    if (current < previous) return <ArrowUpRight size={16} className="text-green-500" title="Improved" />;
    if (current > previous) return <ArrowDownRight size={16} className="text-red-500" title="Dropped" />;
    return <Minus size={16} className="text-gray-400" title="No Change" />;
  };

  if (businesses.length === 0) return <div className="p-8">Please add a business first.</div>;

  return (
    <div className="max-w-5xl mx-auto pb-12">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <TrendingUp size={28} className="text-blue-600" />
            Rank Tracker
          </h1>
          <p className="text-gray-500">Track your local search positions manually over time.</p>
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
        
        {/* LEFT COLUMN: ADD KEYWORD FORM */}
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm h-fit lg:col-span-1">
          <h3 className="text-lg font-semibold mb-4">Add Search Term</h3>
          <form onSubmit={handleAddKeyword} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                <Search size={14}/> Keyword
              </label>
              <input 
                type="text" 
                placeholder="e.g. Best Pizza" 
                required
                className="w-full p-2 border border-gray-300 rounded focus:ring-blue-500"
                value={newKeyword}
                onChange={(e) => setNewKeyword(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                <MapPin size={14}/> Search Location
              </label>
              <input 
                type="text" 
                placeholder="e.g. Brooklyn, NY" 
                required
                className="w-full p-2 border border-gray-300 rounded focus:ring-blue-500"
                value={newLocation}
                onChange={(e) => setNewLocation(e.target.value)}
              />
            </div>
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded flex justify-center items-center gap-2">
              <Plus size={18} /> Start Tracking
            </button>
          </form>
        </div>

        {/* RIGHT COLUMN: KEYWORD LIST & HISTORY */}
        <div className="lg:col-span-2 space-y-4">
          {keywords.length === 0 ? (
            <div className="bg-white p-8 rounded-lg border border-gray-200 shadow-sm text-center text-gray-500">
              No keywords tracked for this business yet. Add one to the left!
            </div>
          ) : (
            keywords.map(kw => {
              const currentRank = kw.history.length > 0 ? kw.history[kw.history.length - 1].rank : 'N/A';
              
              return (
                <div key={kw._id} className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
                  
                  {/* Info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold text-lg text-gray-800">{kw.keyword}</h4>
                      {getTrend(kw.history)}
                    </div>
                    <p className="text-sm text-gray-500 flex items-center gap-1">
                      <MapPin size={12} /> {kw.location}
                    </p>
                  </div>

                  {/* Rank Status */}
                  <div className="text-center px-6 border-l border-r border-gray-100">
                    <span className="block text-xs font-semibold text-gray-400 uppercase">Current Rank</span>
                    <span className={`text-2xl font-bold ${currentRank <= 3 ? 'text-green-600' : currentRank <= 10 ? 'text-blue-600' : 'text-gray-700'}`}>
                      {currentRank === 'N/A' ? '-' : `#${currentRank}`}
                    </span>
                  </div>

                  {/* Update Action */}
                  <div className="flex items-center gap-2">
                    <input 
                      type="number" 
                      min="1"
                      placeholder="New Rank" 
                      className="w-24 p-2 border border-gray-300 rounded text-sm"
                      value={rankInputs[kw._id] || ''}
                      onChange={(e) => setRankInputs({ ...rankInputs, [kw._id]: e.target.value })}
                    />
                    <button 
                      onClick={() => handleUpdateRank(kw._id)}
                      className="bg-gray-800 hover:bg-gray-900 text-white p-2 rounded text-sm font-medium"
                    >
                      Update
                    </button>
                  </div>

                </div>
              );
            })
          )}
        </div>

      </div>
    </div>
  );
}