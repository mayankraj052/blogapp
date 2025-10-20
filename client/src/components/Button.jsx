import { memo } from "react";

const Button = memo(
  ({
    onClick,
    children,
    className = "",
    disabled = false,
    variant = "primary",
    type = "button",
  }) => {
    const variants = {
      primary:
        "bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700",
      secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
      danger: "bg-red-500 text-white hover:bg-red-600",
      success: "bg-green-500 text-white hover:bg-green-600",
    };

    return (
      <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        className={`px-4 py-2 rounded-lg font-semibold transition-all ${
          variants[variant]
        } ${disabled ? "opacity-50 cursor-not-allowed" : ""} ${className}`}
      >
        {children}
      </button>
    );
  }
);

export default Button;



/*. import { memo } from "react";

memo is a React higher-order component (HOC).

Purpose: Prevents unnecessary re-renders of the component if its props haven’t changed.

Example: const MemoizedButton = memo(Button);

If the parent re-renders but the props of Button stay the same, Button will not re-render, which improves performance. 
*/
