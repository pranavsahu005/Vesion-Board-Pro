/**
 * BoardGallery.js - Phase 2 Premium Board Management Home Screen
 */

function BoardGallery({ boards, onOpenBoard, onDeleteBoard, onCreateBoard }) {
    return (
        <div className="min-h-screen bg-[#f8f9fa] p-8 md:p-12" data-name="board-gallery">
            <div className="max-w-6xl mx-auto">
                <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                    <div>
                        <h1 className="text-4xl font-bold text-gray-900 mb-2">My Workspaces</h1>
                        <p className="text-gray-500 font-medium">Manage your vision boards, mind maps, and plans.</p>
                    </div>
                    <button 
                        onClick={onCreateBoard}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-2xl font-bold shadow-lg shadow-blue-200 transition-all flex items-center gap-2 group"
                    >
                        <i className="fas fa-plus group-hover:rotate-90 transition-transform"></i>
                        <span>Create New Board</span>
                    </button>
                </header>

                {boards.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 bg-white/50 backdrop-blur-sm rounded-3xl border-2 border-dashed border-gray-200">
                        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                            <i className="fas fa-folder-open text-3xl text-gray-300"></i>
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">No boards yet</h3>
                        <p className="text-gray-500 mb-8">Start your journey by creating your first creative workspace.</p>
                        <button 
                            onClick={onCreateBoard}
                            className="text-blue-600 font-bold hover:underline"
                        >
                            Create a board now
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {boards.map(board => (
                            <div 
                                key={board.id}
                                className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col"
                            >
                                <div 
                                    className="h-48 bg-gray-50 relative cursor-pointer overflow-hidden"
                                    onClick={() => onOpenBoard(board)}
                                >
                                    {board.thumbnail ? (
                                        <img 
                                            src={board.thumbnail} 
                                            alt={board.name} 
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50">
                                            <i className="fas fa-mountain text-4xl text-blue-200"></i>
                                        </div>
                                    )}
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors"></div>
                                </div>
                                
                                <div className="p-6">
                                    <div className="flex items-start justify-between gap-4 mb-4">
                                        <div className="cursor-pointer" onClick={() => onOpenBoard(board)}>
                                            <h3 className="text-lg font-bold text-gray-800 group-hover:text-blue-600 transition-colors truncate">
                                                {board.name}
                                            </h3>
                                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">
                                                Last edited: {new Date(board.updatedAt).toLocaleDateString()}
                                            </p>
                                        </div>
                                        <button 
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                onDeleteBoard(board.id);
                                            }}
                                            className="w-8 h-8 rounded-full flex items-center justify-center text-gray-300 hover:text-red-500 hover:bg-red-50 transition-all"
                                        >
                                            <i className="fas fa-trash-alt text-sm"></i>
                                        </button>
                                    </div>
                                    
                                    <div className="flex items-center gap-2 mt-auto">
                                        <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-bold uppercase tracking-wider">
                                            {board.mode || 'Life Canvas'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
