import { Loader2 } from "lucide-react";

const Button = ({
  children,
  onClick,
  disabled,
  variant = "primary",
  className = "",
  isLoading = false,
  }) => {
  const base =
    "px-4 py-2 rounded-lg font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm text-sm flex items-center justify-center";
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    success: "bg-green-600 text-white hover:bg-green-700",
    danger: "bg-red-600 text-white hover:bg-red-700",
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {isLoading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : children}
    </button>
  );
};

export default Button;