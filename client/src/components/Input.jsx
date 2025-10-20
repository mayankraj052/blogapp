import { memo } from 'react';
/*memo → Higher-order component from React.

Purpose: Prevents unnecessary re-renders of Input if its props (type, value, onChange, etc.) don’t change.

Useful for forms with many inputs to optimize performance. */

const Input = memo(({ type = 'text', placeholder, value, onChange, className = '' }) => (
  <input
    type={type}
    placeholder={placeholder}
    value={value}
    onChange={onChange}
    className={`w-full border-2 border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all ${className}`}
  />
));

export default Input;
