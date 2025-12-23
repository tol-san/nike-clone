const Icon = ({ children }) => {
  return (
    <button className="w-9 h-9 flex items-center justify-center p-2 hover:bg-nike-gray-200 rounded-full transition">
      <span className="shrink-0">{children}</span>
    </button>
  );
  
};

export default Icon;
