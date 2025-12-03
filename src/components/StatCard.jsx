const StatCard = ({ title, value, icon: Icon, color }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 md:p-6 hover:shadow-lg transition-shadow duration-200">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-xs md:text-sm text-gray-600 font-medium mb-1 md:mb-2">
            {title}
          </p>
          <p className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-800">
            {value}
          </p>
        </div>
        <div className={`${color} p-3 md:p-4 rounded-full`}>
          <Icon className="text-white" size={24} />
        </div>
      </div>
    </div>
  );
};

export default StatCard;