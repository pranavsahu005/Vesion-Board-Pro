/**
 * ModeToggle.js - Phase 2 Dual-Mode Workspace Switcher
 */

function ModeToggle({ mode, setMode }) {
    return (
        <div className="flex bg-gray-100/80 backdrop-blur-md p-1.5 rounded-2xl border border-white/50 shadow-inner" data-name="mode-toggle">
            <button
                onClick={() => setMode('life')}
                className={`flex items-center gap-2 px-6 py-2 rounded-xl text-sm font-bold transition-all duration-300 ${
                    mode === 'life' 
                    ? 'bg-white text-blue-600 shadow-sm scale-100' 
                    : 'text-gray-400 hover:text-gray-600 scale-95 hover:scale-100'
                }`}
            >
                <i className="fas fa-heart"></i>
                <span>Life Canvas</span>
            </button>
            <button
                onClick={() => setMode('flow')}
                className={`flex items-center gap-2 px-6 py-2 rounded-xl text-sm font-bold transition-all duration-300 ${
                    mode === 'flow' 
                    ? 'bg-white text-blue-600 shadow-sm scale-100' 
                    : 'text-gray-400 hover:text-gray-600 scale-95 hover:scale-100'
                }`}
            >
                <i className="fas fa-project-diagram"></i>
                <span>Flow Map</span>
            </button>
        </div>
    );
}
