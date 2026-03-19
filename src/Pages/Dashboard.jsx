import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { Download, Plus, Search, X } from 'lucide-react';
import { createPlan, getHistory } from '@/thunks/plan.thunk';
import { ErrorAlert, Loader, ProposalCard, SearchInput, } from '@/components';
import { Button } from '@/components/ui/button';

export default function Dashboard () {
  const dispatch = useDispatch();
  const { currentResult, history, loading, error } = useSelector((state) => state.plan,);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const searchRef = useRef(null);
  
  // FETCH HISTORY ON MOUNT
  useEffect(() => {
    dispatch(getHistory());
  }, []);
  
  // GLOBAL ⌘F / CTRL+F SHORTCUT — focus topbar search
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
        e.preventDefault();
        searchRef.current?.focus();
      }
      if (e.key === 'Escape') {
        searchRef.current?.blur();
        setSearchQuery('');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);
  
  const handleSubmit = async (query) => {
    const result = await dispatch(createPlan({ query }));
    if (createPlan.fulfilled.match(result)) {
      toast.success('Venue plan generated!');
    }
  };
  
  // FILTER HISTORY BY TOPBAR SEARCH
  const filteredHistory = searchQuery.trim() ? history.filter((item) => item.venueName?.toLowerCase().includes(searchQuery.toLowerCase()) || item.location?.toLowerCase().includes(searchQuery.toLowerCase()) || item.query?.toLowerCase().includes(searchQuery.toLowerCase()),) : history;
  
  // WHEN SEARCHING — show filtered results instead of normal content
  const isSearching = searchQuery.trim().length > 0;
  
  return (<div className="flex flex-col min-h-full">
    
    {/* TOP BAR */}
    <div
      className="h-16 bg-white border-b border-gray-100 px-8 flex items-center justify-between flex-shrink-0 sticky top-0 z-10">
      
      {/* SEARCH BAR — functional */}
      <div
        className={`flex items-center gap-2 border rounded-xl px-3.5 py-2 w-72 transition-all duration-150 ${searchFocused ? 'bg-white border-green-300 ring-2 ring-green-100' : 'bg-gray-50 border-gray-200'}`}
      >
        <Search
          className={`w-4 h-4 flex-shrink-0 transition-colors ${searchFocused ? 'text-green-700' : 'text-gray-400'}`}/>
        <input
          ref={searchRef}
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
          placeholder="Search plans..."
          className="flex-1 bg-transparent text-sm text-gray-700 placeholder:text-gray-400 outline-none min-w-0"
        />
        {searchQuery ? (<button onClick={() => setSearchQuery('')}
                                className="flex-shrink-0 text-gray-400 hover:text-gray-600 transition-colors">
          <X className="w-3.5 h-3.5"/>
        </button>) : (<span
          className="flex-shrink-0 text-[10px] text-gray-300 border border-gray-200 rounded px-1.5 py-0.5 font-mono">
              ⌘F
            </span>)}
      </div>
      
      {/* USER INFO */}
      <div className="flex items-center gap-3">
        <div
          className="w-9 h-9 rounded-full bg-gradient-to-br from-green-400 to-green-700 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
          V
        </div>
        <div className="text-right">
          <p className="text-sm font-semibold text-gray-800 leading-none">VenueIQ</p>
          <p className="text-xs text-gray-400 mt-0.5">admin@venueiq.in</p>
        </div>
      </div>
    </div>
    
    {/* PAGE CONTENT */}
    <div className="p-8 space-y-6 flex-1">
      
      {/* PAGE HEADER */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Dashboard</h1>
          <p className="text-gray-400 text-sm mt-1 font-normal">
            Plan, prioritize, and find the perfect venue with ease.
          </p>
        </div>
        
        {/* ACTION BUTTONS */}
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            className="flex items-center gap-2 text-sm font-medium border-gray-200 text-gray-700 hover:bg-gray-50 rounded-xl"
            onClick={() => toast.info('Export coming soon!')}
          >
            <Download className="w-4 h-4"/>
            Export Data
          </Button>
          <Button
            className="flex items-center gap-2 text-sm font-medium bg-green-800 hover:bg-green-900 rounded-xl"
            onClick={() => document.querySelector('textarea')?.focus()}
          >
            <Plus className="w-4 h-4"/>
            New Plan
          </Button>
        </div>
      </div>
      
      {/* SEARCH RESULTS VIEW — shown when topbar search is active */}
      {isSearching ? (<div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
            Search results for "{searchQuery}"
          </h2>
          <span className="text-xs text-gray-400">{filteredHistory.length} found</span>
        </div>
        
        {filteredHistory.length === 0 ? (<div
          className="bg-white border border-gray-100 rounded-2xl p-10 flex flex-col items-center gap-2 text-center">
          <Search className="w-8 h-8 text-gray-200"/>
          <p className="text-gray-500 text-sm font-medium">No plans match "{searchQuery}"</p>
          <p className="text-gray-400 text-xs">Try searching by venue name, location, or description</p>
        </div>) : (<div className="space-y-3">
          {filteredHistory.map((item, index) => (<ProposalCard key={item._id || index} result={item}/>))}
        </div>)}
      </div>) : (<>
        {/* NORMAL VIEW */}
        
        {/* SEARCH INPUT */}
        <SearchInput onSubmit={handleSubmit} loading={loading}/>
        
        {/* ERROR */}
        {error && <ErrorAlert message={error}/>}
        
        {/* LOADING STATE */}
        {loading && <Loader/>}
        
        {/* CURRENT RESULT */}
        {!loading && currentResult && (<div>
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
            Your Venue Proposal
          </h2>
          <ProposalCard result={currentResult} isLatest={true}/>
        </div>)}
        
        {/* RECENT HISTORY PREVIEW */}
        {!loading && history.length > 0 && (<div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
              Recent Searches
            </h2>
            <span className="text-xs text-gray-400">{history.length} total</span>
          </div>
          <div className="space-y-3">
            {history.slice(0, 3).map((item, index) => (<ProposalCard key={item._id || index} result={item}/>))}
          </div>
        </div>)}
      </>)}
    </div>
  </div>);
}