const Topbar = () => {
  return (
    <>
      {/* TOPBAR */}
      <header className="fixed inset-x-0 top-0 h-16 border-b border-teal-600/40 bg-gradient-to-r from-teal-700 to-emerald-600 px-4 shadow-lg">
        <div className="flex h-full items-center justify-between">
          {/* LEFT */}
          <div className="flex items-center gap-3">
            <button className="text-xl font-extrabold tracking-wide text-white md:text-2xl">
              PRO-TRACK
            </button>
          </div>
        </div>
      </header>
    </>
  );
};

export default Topbar;
