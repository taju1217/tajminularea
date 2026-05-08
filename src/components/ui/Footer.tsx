export function Footer() {
  return (
    <footer className="relative z-20 border-t border-white/5 flex flex-col md:flex-row justify-between items-center bg-black/40 backdrop-blur-md px-6 md:px-12 py-6 gap-6">
      
      <div className="flex flex-wrap items-center justify-center gap-8 text-[10px] uppercase tracking-widest text-white/30">
        <div className="flex items-center gap-2">
          <div className="w-1 h-1 bg-white rounded-full"></div>
          Awwwards SOTD
        </div>
        <div className="flex items-center gap-2">
          <div className="w-1 h-1 bg-white rounded-full"></div>
          CSS Design Awards
        </div>
        <div className="flex items-center gap-2">
          <div className="w-1 h-1 bg-white rounded-full"></div>
          FWA Platinum
        </div>
      </div>
      
      <div className="flex flex-col md:flex-row items-center gap-6">
        <div className="flex -space-x-3">
          <div className="w-8 h-8 rounded-full border-2 border-[#050505] bg-gray-800 flex items-center justify-center text-[10px] text-white">T</div>
          <div className="w-8 h-8 rounded-full border-2 border-[#050505] bg-gray-700 flex items-center justify-center text-[10px] text-white">S</div>
          <div className="w-8 h-8 rounded-full border-2 border-[#050505] bg-gray-600 flex items-center justify-center text-[10px] text-white">A</div>
        </div>
        <span className="text-xs text-white/50">Trusted by 40+ global brands</span>
      </div>

    </footer>
  );
}
