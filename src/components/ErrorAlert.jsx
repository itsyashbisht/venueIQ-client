import { AlertTriangle, X } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { clearPlanError } from '@/Slices/plan.slice';

const ErrorAlert = ({ message }) => {
  const dispatch = useDispatch();

  if (!message) return null;

  return (
    <div className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-xl p-4">
      <AlertTriangle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
      <p className="text-red-600 text-sm flex-1 leading-relaxed">{message}</p>
      <button
        onClick={() => dispatch(clearPlanError())}
        className="text-red-400 hover:text-red-600 transition-colors flex-shrink-0"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

export default ErrorAlert;
