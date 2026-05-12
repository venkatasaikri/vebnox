// frontend/src/pages/ReviewBooster.jsx
import { useState, useEffect } from 'react';
import useBusinessStore from '../store/useBusinessStore';
import useReviewStore from '../store/useReviewStore';
import { MessageCircle, Send, Star, MousePointerClick, RefreshCw } from 'lucide-react';

export default function ReviewBooster() {
  const { businesses, fetchBusinesses } = useBusinessStore();
  const { logReviewSent } = useReviewStore();
  
  const [selectedBusiness, setSelectedBusiness] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');

  useEffect(() => {
    fetchBusinesses();
  }, []);

  // Set the first business as default if available
  useEffect(() => {
    if (businesses.length > 0 && !selectedBusiness) {
      setSelectedBusiness(businesses[0]._id);
    }
  }, [businesses]);

  const activeBusiness = businesses.find(b => b._id === selectedBusiness);

  const handleSendWhatsApp = async (e) => {
    e.preventDefault();
    if (!activeBusiness || !customerPhone) return;

    // 1. Construct the Smart Tracking Link (Use localhost for dev, your actual domain in prod)
    const baseUrl = import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace('/api', '') : 'http://localhost:5000';
    const trackingLink = `${baseUrl}/api/reviews/redirect/${activeBusiness._id}`;

    // 2. Construct the Message
    const message = `Hi ${customerName ? customerName : 'there'}, thank you for choosing ${activeBusiness.name}! We'd really appreciate it if you could take 10 seconds to leave us a quick review here: ${trackingLink}`;

    // 3. Clean the phone number (remove spaces, dashes)
    const cleanPhone = customerPhone.replace(/\D/g, '');

    // 4. Create the WhatsApp API Link
    const waLink = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;

    // 5. Log the "Send" in our backend database
    await logReviewSent(activeBusiness._id);
    
    // Refresh businesses to update the metrics on screen
    fetchBusinesses();

    // 6. Open WhatsApp Web / App
    window.open(waLink, '_blank');
    
    // Clear the form
    setCustomerName('');
    setCustomerPhone('');
  };

  if (businesses.length === 0) {
    return <div className="p-8">Please add a business profile first to use the Review Booster.</div>;
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <Star size={28} className="text-yellow-500" />
          Review Booster
        </h1>
        <p className="text-gray-500">Send perfectly formatted review requests directly via WhatsApp.</p>
      </div>

      {/* METRICS DASHBOARD */}
      {activeBusiness && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-full"><Send size={24} /></div>
            <div>
              <p className="text-sm text-gray-500 font-semibold uppercase">Requests Sent</p>
              <p className="text-2xl font-bold text-gray-800">{activeBusiness.metrics?.reviewRequestsSent || 0}</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-purple-50 text-purple-600 rounded-full"><MousePointerClick size={24} /></div>
            <div>
              <p className="text-sm text-gray-500 font-semibold uppercase">Links Clicked</p>
              <p className="text-2xl font-bold text-gray-800">{activeBusiness.metrics?.reviewLinksClicked || 0}</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-green-50 text-green-600 rounded-full"><Star size={24} /></div>
            <div>
              <p className="text-sm text-gray-500 font-semibold uppercase">Conversion Rate</p>
              <p className="text-2xl font-bold text-gray-800">
                {activeBusiness.metrics?.reviewRequestsSent > 0 
                  ? Math.round((activeBusiness.metrics.reviewLinksClicked / activeBusiness.metrics.reviewRequestsSent) * 100) 
                  : 0}%
              </p>
            </div>
          </div>
        </div>
      )}

      {/* GENERATOR FORM */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden flex flex-col md:flex-row">
        
        {/* Left Side: Inputs */}
        <div className="p-6 md:w-1/2 border-r border-gray-200">
          <h3 className="text-lg font-semibold mb-4">Send a Request</h3>
          <form onSubmit={handleSendWhatsApp} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Select Business</label>
              <select 
                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                value={selectedBusiness}
                onChange={(e) => setSelectedBusiness(e.target.value)}
              >
                {businesses.map(b => (
                  <option key={b._id} value={b._id}>{b.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Customer Name (Optional)</label>
              <input 
                type="text" 
                placeholder="e.g., Sarah" 
                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp Number (with Country Code)</label>
              <input 
                type="text" 
                placeholder="e.g., 1234567890" 
                required
                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
              />
              <p className="text-xs text-gray-500 mt-1">Do not include '+' or spaces.</p>
            </div>

            <button 
              type="submit" 
              className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white font-medium py-3 px-4 rounded flex items-center justify-center gap-2 transition-colors mt-6"
            >
              <MessageCircle size={20} />
              Open WhatsApp to Send
            </button>
          </form>
        </div>

        {/* Right Side: Live Preview */}
        <div className="p-6 md:w-1/2 bg-gray-50 flex flex-col items-center justify-center">
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 relative w-full max-w-sm">
            {/* WhatsApp message tail shape */}
            <div className="absolute top-0 -left-2 w-4 h-4 bg-white border-l border-t border-gray-200 transform -skew-x-12"></div>
            
            <p className="text-gray-800 text-sm whitespace-pre-wrap">
              Hi {customerName ? customerName : 'there'}, thank you for choosing {activeBusiness?.name || '[Business Name]'}! We'd really appreciate it if you could take 10 seconds to leave us a quick review here:
              <br/><br/>
              <span className="text-blue-500 cursor-pointer">
                http://vebnox.com/api/reviews/redirect/xyz...
              </span>
            </p>
            <span className="text-[10px] text-gray-400 block mt-2 text-right">Just now</span>
          </div>
          <p className="text-sm text-gray-400 mt-6 flex items-center gap-2">
            <RefreshCw size={14} /> Live Message Preview
          </p>
        </div>

      </div>
    </div>
  );
}