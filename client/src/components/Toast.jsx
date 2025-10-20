import { memo, useEffect } from 'react';
import { X, Check } from 'lucide-react';

const Toast = memo(({ id, message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => onClose(id), 3000);
    return () => clearTimeout(timer);
  }, [id, onClose]);

  const bgColor = type === 'success' ? 'bg-green-500' : type === 'error' ? 'bg-red-500' : 'bg-blue-500';

  return (
    <div className={`fixed top-4 right-4 ${bgColor} text-white px-6 py-3 rounded-lg shadow-lg z-50 flex items-center gap-2 animate-pulse`}>
      {type === 'success' && <Check className="w-5 h-5" />}
      <span>{message}</span>
      <button onClick={() => onClose(id)} className="ml-2">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
});

export default Toast;
