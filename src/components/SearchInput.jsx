import { useState } from 'react';
import { Lightbulb, Send, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

const EXAMPLE_QUERIES = [
  '10-person leadership retreat in Rishikesh, 3 days, ₹3L budget',
  '50-person annual conference in Mumbai, 2 days, ₹15L budget',
  'Team offsite for 20 people near Goa, 4 days, mix of work and leisure',
];

const SearchInput = ({ onSubmit, loading }) => {
  const [query, setQuery] = useState('');
  
  const handleSubmit = () => {
    if (!query.trim() || loading) return;
    onSubmit(query.trim());
    setQuery('');
  };
  
  const handleKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') handleSubmit();
  };
  
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      {/* HEADER STRIP */}
      <div className="flex items-center justify-between px-5 pt-5 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-green-800 flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5 text-white"/>
          </div>
          <span className="text-sm font-semibold text-gray-800">
            Describe your event
          </span>
        </div>
        <span className="text-[11px] text-gray-300 font-mono bg-gray-50 border border-gray-100 rounded-md px-2 py-0.5">
          ⌘ Enter
        </span>
      </div>
      
      {/* TEXTAREA */}
      <div className="px-5">
        <Textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="e.g. A 10-person leadership retreat in the mountains for 3 days with a ₹3L budget..."
          className="min-h-[100px] text-sm bg-gray-50 border-gray-200 text-gray-800 placeholder:text-gray-400 focus-visible:ring-green-700 focus-visible:bg-white transition-colors"
          disabled={loading}
        />
      </div>
      
      {/* EXAMPLES */}
      <div className="px-5 pt-3">
        <div className="flex items-center gap-1.5 mb-2">
          <Lightbulb className="w-3 h-3 text-gray-400"/>
          <p className="text-[11px] text-gray-400 font-medium">Try an example</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {EXAMPLE_QUERIES.map((ex, i) => (
            <button
              key={i}
              onClick={() => setQuery(ex)}
              disabled={loading}
              className="text-xs text-gray-500 hover:text-green-800 bg-gray-50 hover:bg-green-50 border border-gray-200 hover:border-green-200 rounded-lg px-3 py-1.5 transition-all duration-150 disabled:opacity-40 text-left"
            >
              {ex}
            </button>
          ))}
        </div>
      </div>
      
      {/* FOOTER */}
      <div className="flex items-center justify-between px-5 py-4 mt-3 border-t border-gray-100">
        <p className="text-xs text-gray-400">
          {query.length > 0
            ? <span className="text-green-700 font-medium">{query.length} characters</span>
            : 'Be as specific as possible for best results'}
        </p>
        <Button
          onClick={handleSubmit}
          disabled={!query.trim() || loading}
          className="flex items-center gap-2 bg-green-800 hover:bg-green-900 rounded-xl px-5 text-sm font-medium"
        >
          <Send className="w-3.5 h-3.5"/>
          {loading ? 'Planning...' : 'Plan My Event'}
        </Button>
      </div>
    </div>
  );
};

export default SearchInput;