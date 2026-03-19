import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Clock, RefreshCw } from 'lucide-react';
import { getHistory } from '@/thunks/plan.thunk';
import { HistoryList } from '@/components';
import { Button } from '@/components/ui/button';

export default function History() {
  const dispatch = useDispatch();
  const { history, historyLoading } = useSelector((state) => state.plan);

  useEffect(() => {
    dispatch(getHistory());
  }, []);

  const handleRefresh = () => {
    dispatch(getHistory());
  };

  return (
    <div className="p-8 space-y-6">
      {/* PAGE HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">History</h1>
          <p className="text-gray-500 text-sm mt-1">
            All your previous event searches — {history.length} total
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={handleRefresh}
          disabled={historyLoading}
          className="flex items-center gap-2"
        >
          <RefreshCw
            className={`w-3.5 h-3.5 ${historyLoading ? 'animate-spin' : ''}`}
          />
          Refresh
        </Button>
      </div>

      {/* HISTORY SECTION */}
      <div className="bg-white border border-gray-100 shadow-sm rounded-2xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <Clock className="w-4 h-4 text-gray-400" />
          <h2 className="text-sm font-semibold text-gray-600">All Searches</h2>
        </div>

        <HistoryList history={history} historyLoading={historyLoading} />
      </div>
    </div>
  );
}
