// frontend/src/pages/AiAssistant.jsx
import { useState, useEffect } from 'react';
import useBusinessStore from '../store/useBusinessStore';
import useAiStore from '../store/useAiStore';
import { Sparkles, MessageSquare, PenTool, Copy, Check } from 'lucide-react';

export default function AiAssistant() {
  const { businesses, fetchBusinesses } = useBusinessStore();
  const { generatePost, generateReply, isGeneratingPost, isGeneratingReply } = useAiStore();
  
  const [activeTab, setActiveTab] = useState('post'); // 'post' or 'reply'
  const [selectedBusiness, setSelectedBusiness] = useState('');
  const [copied, setCopied] = useState(false);

  // Post Form State
  const [postTopic, setPostTopic] = useState('');
  const [postTone, setPostTone] = useState('professional');
  const [generatedPostResult, setGeneratedPostResult] = useState('');

  // Reply Form State
  const [reviewText, setReviewText] = useState('');
  const [reviewSentiment, setReviewSentiment] = useState('positive');
  const [generatedReplyResult, setGeneratedReplyResult] = useState('');

  useEffect(() => {
    fetchBusinesses();
  }, []);

  useEffect(() => {
    if (businesses.length > 0 && !selectedBusiness) {
      setSelectedBusiness(businesses[0]._id);
    }
  }, [businesses]);

  const handleGeneratePost = async (e) => {
    e.preventDefault();
    if (!selectedBusiness) return;
    const result = await generatePost({ businessId: selectedBusiness, topic: postTopic, tone: postTone });
    setGeneratedPostResult(result);
    setCopied(false);
  };

  const handleGenerateReply = async (e) => {
    e.preventDefault();
    if (!selectedBusiness || !reviewText) return;
    const result = await generateReply({ businessId: selectedBusiness, reviewText, sentiment: reviewSentiment });
    setGeneratedReplyResult(result);
    setCopied(false);
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (businesses.length === 0) return <div className="p-8">Please add a business first.</div>;

  return (
    <div className="max-w-5xl mx-auto pb-12">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <Sparkles size={28} className="text-blue-600" />
            AI Content Assistant
          </h1>
          <p className="text-gray-500">Generate high-converting posts and professional review replies in seconds.</p>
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

      {/* TABS */}
      <div className="flex gap-4 mb-6 border-b border-gray-200">
        <button 
          className={`pb-3 px-4 font-medium flex items-center gap-2 transition-colors ${activeTab === 'post' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-800'}`}
          onClick={() => setActiveTab('post')}
        >
          <PenTool size={18} /> Google Post Writer
        </button>
        <button 
          className={`pb-3 px-4 font-medium flex items-center gap-2 transition-colors ${activeTab === 'reply' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-800'}`}
          onClick={() => setActiveTab('reply')}
        >
          <MessageSquare size={18} /> Review Replier
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* INPUT COLUMN */}
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm h-fit">
          
          {/* POST WRITER FORM */}
          {activeTab === 'post' && (
            <form onSubmit={handleGeneratePost} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">What is this post about?</label>
                <textarea 
                  placeholder="e.g., We are offering 20% off all plumbing services this Friday..." 
                  className="w-full p-3 border border-gray-300 rounded focus:ring-blue-500 h-32 resize-none"
                  value={postTopic}
                  onChange={(e) => setPostTopic(e.target.value)}
                ></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tone</label>
                <select 
                  className="w-full p-2 border border-gray-300 rounded"
                  value={postTone}
                  onChange={(e) => setPostTone(e.target.value)}
                >
                  <option value="professional">Professional & Helpful</option>
                  <option value="promotional">Promotional & Exciting</option>
                </select>
              </div>
              <button disabled={isGeneratingPost} type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded flex justify-center items-center gap-2 disabled:opacity-70">
                {isGeneratingPost ? 'Generating Magic...' : <><Sparkles size={18} /> Generate Post</>}
              </button>
            </form>
          )}

          {/* REVIEW REPLIER FORM */}
          {activeTab === 'reply' && (
            <form onSubmit={handleGenerateReply} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Paste the Customer's Review</label>
                <textarea 
                  placeholder="e.g., The food was great but the service was a little slow..." 
                  required
                  className="w-full p-3 border border-gray-300 rounded focus:ring-blue-500 h-32 resize-none"
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                ></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Review Sentiment</label>
                <select 
                  className="w-full p-2 border border-gray-300 rounded"
                  value={reviewSentiment}
                  onChange={(e) => setReviewSentiment(e.target.value)}
                >
                  <option value="positive">Positive (5 Star)</option>
                  <option value="negative">Negative / Complaint</option>
                </select>
              </div>
              <button disabled={isGeneratingReply} type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded flex justify-center items-center gap-2 disabled:opacity-70">
                {isGeneratingReply ? 'Crafting Reply...' : <><Sparkles size={18} /> Generate Reply</>}
              </button>
            </form>
          )}
        </div>

        {/* OUTPUT COLUMN */}
        <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 shadow-inner h-full min-h-[300px] flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">AI Output</h3>
            {((activeTab === 'post' && generatedPostResult) || (activeTab === 'reply' && generatedReplyResult)) && (
              <button 
                onClick={() => handleCopy(activeTab === 'post' ? generatedPostResult : generatedReplyResult)}
                className="text-sm flex items-center gap-1 text-gray-600 hover:text-blue-600 font-medium transition-colors"
              >
                {copied ? <><Check size={16} className="text-green-500"/> Copied!</> : <><Copy size={16}/> Copy Text</>}
              </button>
            )}
          </div>
          
          <div className="flex-1 bg-white border border-gray-200 rounded p-4 text-gray-800 whitespace-pre-wrap">
            {activeTab === 'post' ? (
              generatedPostResult || <span className="text-gray-400 italic">Your generated Google Post will appear here...</span>
            ) : (
              generatedReplyResult || <span className="text-gray-400 italic">Your professional review reply will appear here...</span>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}