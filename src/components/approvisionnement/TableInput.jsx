const TableInput = ({
  value,
  onChange,
  type = "text",
  placeholder,
  className = "",
}) => (
  <input
    type={type}
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    className={`w-full px-2 py-1.5 text-xs border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-all ${className}`}
  />
);

export default TableInput;