import { Clock, Inbox, MapPin } from 'lucide-react';

const HistoryList = ({ history, historyLoading }) => {
  // SKELETON LOADER
  if (historyLoading) {
    return (<div className="space-y-3">
        {[1, 2, 3].map((i) => (<div key={i} className="bg-gray-50 rounded-xl p-4 animate-pulse">
            <div className="h-4 bg-gray-200 rounded-lg w-2/3 mb-2.5"/>
            <div className="h-3 bg-gray-200 rounded-lg w-1/3 mb-2"/>
            <div className="h-3 bg-gray-100 rounded-lg w-1/2"/>
          </div>))}
      </div>);
  }
  
  // EMPTY STATE
  if (!history || history.length === 0) {
    return (<div className="flex flex-col items-center justify-center py-14 gap-3">
        <div className="w-14 h-14 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center">
          <Inbox className="w-6 h-6 text-gray-300"/>
        </div>
        <div className="text-center">
          <p className="text-gray-600 text-sm font-semibold">No searches yet</p>
          <p className="text-gray-400 text-xs mt-0.5">
            Your planned events will appear here
          </p>
        </div>
      </div>);
  }
  
  return (<div className="space-y-2.5">
      {history.map((item, index) => (<div
          key={item._id || index}
          className="group flex items-center gap-4 bg-white border border-gray-100 rounded-xl px-4 py-3.5 hover:border-gray-200 hover:shadow-sm transition-all duration-150"
        >
          {/* LEFT — index dot */}
          <div
            className="flex-shrink-0 w-7 h-7 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center">
            <span className="text-[10px] font-bold text-gray-400">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>
          
          {/* CENTER — venue + location + query */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-900 truncate leading-tight">
              {item.venueName}
            </p>
            <div className="flex items-center gap-1 mt-0.5">
              <MapPin className="w-3 h-3 text-gray-400 flex-shrink-0"/>
              <span className="text-xs text-gray-500 truncate">{item.location}</span>
            </div>
            <p className="text-xs text-gray-400 truncate mt-0.5 italic">
              "{item.query}"
            </p>
          </div>
          
          {/* RIGHT — cost + date */}
          <div className="flex-shrink-0 flex flex-col items-end gap-1.5">
            <span
              className="text-xs font-semibold text-green-800 bg-green-50 border border-green-100 rounded-lg px-2.5 py-1">
              {item.estimatedCost}
            </span>
            {item.createdAt && (<div className="flex items-center gap-1">
                <Clock className="w-2.5 h-2.5 text-gray-300"/>
                <span className="text-[10px] text-gray-400">
                  {new Date(item.createdAt).toLocaleDateString('en-IN', {
                    month: 'short', day: 'numeric',
                  })}
                </span>
              </div>)}
          </div>
        </div>))}
    </div>);
};

export default HistoryList;