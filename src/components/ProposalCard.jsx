import { ArrowUpRight, Calendar, IndianRupee, MapPin, Sparkles } from 'lucide-react';

const ProposalCard = ({ result, isLatest = false }) => {
  if (!result) return null;
  
  const { venueName, location, estimatedCost, whyItFits, query, createdAt } = result;
  
  return (
    <div
      className={`bg-white rounded-2xl border transition-all duration-200 overflow-hidden hover:shadow-md ${
        isLatest
          ? 'border-green-200 shadow-sm shadow-green-50'
          : 'border-gray-100 shadow-sm'
      }`}
    >
      {/* TOP ACCENT BAR — only for latest */}
      {isLatest && <div className="h-1 w-full bg-gradient-to-r from-green-700 via-green-500 to-green-300"/>}
      
      <div className="p-5">
        {/* HEADER ROW */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            {/* LATEST PILL */}
            {isLatest && (
              <div
                className="inline-flex items-center gap-1 bg-green-50 border border-green-200 rounded-full px-2.5 py-0.5 mb-2">
                <Sparkles className="w-3 h-3 text-green-700"/>
                <span className="text-[11px] font-semibold text-green-700 uppercase tracking-wider">
                  Latest Proposal
                </span>
              </div>
            )}
            
            {/* VENUE NAME */}
            <h3 className="text-base font-bold text-gray-900 leading-tight truncate">
              {venueName}
            </h3>
            
            {/* LOCATION */}
            <div className="flex items-center gap-1.5 mt-1">
              <MapPin className="w-3.5 h-3.5 text-gray-400 flex-shrink-0"/>
              <span className="text-gray-500 text-sm truncate">{location}</span>
            </div>
          </div>
          
          {/* COST BADGE */}
          <div
            className="flex-shrink-0 flex items-center gap-1 bg-green-800 text-white text-xs font-semibold px-3 py-1.5 rounded-xl">
            <IndianRupee className="w-3 h-3"/>
            <span>{estimatedCost}</span>
          </div>
        </div>
        
        {/* WHY IT FITS */}
        <div className="mt-4 bg-gray-50 rounded-xl p-4 border border-gray-100">
          <div className="flex items-center gap-1.5 mb-1.5">
            <ArrowUpRight className="w-3.5 h-3.5 text-green-700"/>
            <span className="text-[11px] font-semibold text-green-700 uppercase tracking-wider">
              Why it fits
            </span>
          </div>
          <p className="text-gray-600 text-sm leading-relaxed">{whyItFits}</p>
        </div>
        
        {/* FOOTER ROW — query + timestamp */}
        {(query || createdAt) && (
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100 gap-3">
            {query && (
              <p className="text-xs text-gray-400 italic truncate flex-1">
                "{query}"
              </p>
            )}
            {createdAt && (
              <div className="flex items-center gap-1 flex-shrink-0">
                <Calendar className="w-3 h-3 text-gray-300"/>
                <span className="text-xs text-gray-400">
                  {new Date(createdAt).toLocaleDateString('en-IN', {
                    month: 'short',
                    day: 'numeric',
                  })}
                </span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProposalCard;