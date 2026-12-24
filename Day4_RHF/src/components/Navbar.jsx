const Navbar = ({fn}) => {
  return (
    <nav className="border-b border-gray-800 bg-gray-900 px-6 py-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        
        {/* Brand & Section Title */}
        <div className="flex items-center gap-3">
          <span className="text-xl font-bold tracking-tight text-white">
            Zovero<span className="text-blue-500">.</span>
          </span>
          <span className="text-gray-700">|</span>
          <span className="text-sm font-medium text-gray-400">
            Employee Directory
          </span>
        </div>

        <div className="flex text-white gap-7 cursor-pointer">
          <h3> Home </h3>
          <h3> About </h3>
          <h3> Contact </h3>
        </div>

        {/* Create User Button */}
        <button
          type="button"
          className="cursor-pointer rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500 transition-colors"
          onClick={fn}
        >
          + Create User
        </button>

      </div>
    </nav>
  );
};

export default Navbar;
