const Card = ({ title, value, subtitle }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 border border-gray-200 flex flex-col items-center justify-center w-36">
      <h3 className="text-sm font-medium text-gray-500">{title}</h3>
      <p className="text-2xl font-bold text-indigo-600 my-2">{value}</p>
      {subtitle && <span className="text-xs text-gray-400">{subtitle}</span>}
    </div>
  );
};

export default Card;
