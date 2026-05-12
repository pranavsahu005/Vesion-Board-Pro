/**
 * App.js - Phase 2 Unified Creative Intelligence Workspace Orchestrator
 */

function App() {
    // --- Application State ---
    const [canvas, setCanvas] = React.useState(null);
    const [mode, setMode] = React.useState('life'); // 'life' (Personal) or 'flow' (Technical)
    const [currentBoard, setCurrentBoard] = React.useState(null);
    const [boards, setBoards] = React.useState([]);
    const [isGalleryOpen, setIsGalleryOpen] = React.useState(true);
    
    // UI State
    const [activeTool, setActiveTool] = React.useState('select');
    const [zoom, setZoom] = React.useState(1);
    const [lastSaved, setLastSaved] = React.useState(null);
    const [selectedObject, setSelectedObject] = React.useState(null);
    const [showNodePanel, setShowNodePanel] = React.useState(false);
    const [showWidgets, setShowWidgets] = React.useState(false);
    const [isPanning, setIsPanning] = React.useState(false);

    // --- Initialization & Persistence ---
    React.useEffect(() => {
        refreshBoards();
    }, []);

    const refreshBoards = async () => {
        try {
            const allBoards = await getAllBoards();
            setBoards(allBoards);
        } catch (error) {
            console.error('Failed to load boards:', error);
        }
    };

    React.useEffect(() => {
        if (currentBoard && !canvas) {
            initWorkspace();
        }
    }, [currentBoard, canvas]);

    React.useEffect(() => {
        if (canvas) {
            setupCanvasInteractions();
            loadBoardData();
            startAutoSave();
        }
    }, [canvas]);

    // Handle Tool changes
    React.useEffect(() => {
        if (!canvas) return;
        
        // Reset modes
        canvas.isDrawingMode = false;
        
        if (activeTool === 'draw') {
            enableDrawingMode(canvas);
        } else if (activeTool === 'connect') {
            const cleanup = initConnectorDrawing(canvas, () => {
                // Connection complete
            });
            return cleanup;
        }
    }, [activeTool, canvas]);

    const initWorkspace = () => {
        const canvasEl = document.getElementById('vision-board');
        if (!canvasEl) {
            setTimeout(initWorkspace, 100);
            return;
        }

        const fabricCanvas = new fabric.Canvas('vision-board', {
            width: window.innerWidth,
            height: window.innerHeight,
            allowTouchScrolling: true
        });

        initInfiniteCanvas(fabricCanvas);
        setCanvas(fabricCanvas);

        const handleResize = () => {
            fabricCanvas.setDimensions({
                width: window.innerWidth,
                height: window.innerHeight
            });
            fabricCanvas.renderAll();
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    };

    const setupCanvasInteractions = () => {
        let lastPosX, lastPosY;

        // Pan handling (Space or Alt + Left Click, or Middle Click)
        canvas.on('mouse:down', (opt) => {
            const evt = opt.e;
            if (evt.button === 1 || (evt.button === 0 && (evt.altKey || activeTool === 'pan'))) {
                setIsPanning(true);
                canvas.selection = false;
                lastPosX = evt.clientX;
                lastPosY = evt.clientY;
            }
        });

        canvas.on('mouse:move', (opt) => {
            if (isPanning) {
                const evt = opt.e;
                const vpt = canvas.viewportTransform;
                vpt[4] += evt.clientX - lastPosX;
                vpt[5] += evt.clientY - lastPosY;
                canvas.requestRenderAll();
                applyViewportCulling(canvas);
                lastPosX = evt.clientX;
                lastPosY = evt.clientY;
            }
        });

        canvas.on('mouse:up', () => {
            setIsPanning(false);
            canvas.selection = true;
        });

        // Zoom handling
        canvas.on('mouse:wheel', (opt) => {
            const newZoom = handleZoom(canvas, opt);
            setZoom(newZoom);
            applyViewportCulling(canvas);
        });

        // Selection Handling
        canvas.on('selection:created', (e) => setSelectedObject(e.selected[0]));
        canvas.on('selection:updated', (e) => setSelectedObject(e.selected[0]));
        canvas.on('selection:cleared', () => setSelectedObject(null));

        // Keyboard Shortcuts (Section 10)
        const handleKeyDown = (e) => {
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

            if (e.key === 'Backspace' || e.key === 'Delete') {
                const activeObjects = canvas.getActiveObjects();
                activeObjects.forEach(obj => {
                    // Cleanup connections
                    canvas.getObjects('connector').forEach(conn => {
                        if (conn.fromNode === obj || conn.toNode === obj) canvas.remove(conn);
                    });
                    canvas.remove(obj);
                });
                canvas.discardActiveObject().renderAll();
            }

            if (e.ctrlKey || e.metaKey) {
                switch(e.key.toLowerCase()) {
                    case 'z': e.preventDefault(); break;
                    case 'y': e.preventDefault(); break;
                    case 'a': e.preventDefault(); canvas.discardActiveObject(); canvas.setActiveObject(new fabric.ActiveSelection(canvas.getObjects(), { canvas })); canvas.requestRenderAll(); break;
                }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    };

    const loadBoardData = () => {
        if (currentBoard && currentBoard.data) {
            canvas.loadFromJSON(currentBoard.data, () => {
                const vpt = currentBoard.viewport || [1, 0, 0, 1, 0, 0];
                canvas.setViewportTransform(vpt);
                setZoom(canvas.getZoom());
                canvas.renderAll();
                applyViewportCulling(canvas);
            });
        }
    };

    const startAutoSave = () => {
        let saveTimeout;
        const debouncedSave = () => {
            clearTimeout(saveTimeout);
            saveTimeout = setTimeout(async () => {
                if (canvas && currentBoard) {
                    const json = canvas.toJSON(['isSmartNode', 'nodeId', 'notes', 'tasks', 'links', 'media', 'tags', 'fromNode', 'toNode']);
                    const thumbnail = canvas.toDataURL({ format: 'png', quality: 0.1, multiplier: 0.1 });
                    
                    const updatedBoard = await saveBoard({
                        ...currentBoard,
                        data: json,
                        viewport: canvas.viewportTransform,
                        thumbnail: thumbnail,
                        mode: mode
                    });
                    
                    setLastSaved(new Date());
                    setCurrentBoard(updatedBoard);
                }
            }, 1000);
        };

        canvas.on('object:modified', debouncedSave);
        canvas.on('object:added', debouncedSave);
        canvas.on('object:removed', debouncedSave);
    };

    // --- Actions ---
    const handleCreateBoard = async () => {
        const name = prompt('Workspace Name:', 'New Project');
        if (name) {
            const newBoard = {
                id: `board_${Date.now()}`,
                name,
                data: null,
                updatedAt: new Date().toISOString(),
                mode: 'life'
            };
            const saved = await saveBoard(newBoard);
            setCurrentBoard(saved);
            setIsGalleryOpen(false);
            refreshBoards();
        }
    };

    const handleOpenBoard = (board) => {
        setCurrentBoard(board);
        setMode(board.mode || 'life');
        setIsGalleryOpen(false);
    };

    const handleDeleteBoard = async (id) => {
        if (confirm('Delete this workspace permanently?')) {
            await deleteBoard(id);
            refreshBoards();
        }
    };

    const handleBackToGallery = () => {
        if (canvas) canvas.dispose();
        setCanvas(null);
        setCurrentBoard(null);
        setIsGalleryOpen(true);
        refreshBoards();
    };

    return (
        <div className="app-container glass-panel" data-name="app-container">
            {isGalleryOpen ? (
                <BoardGallery 
                    boards={boards}
                    onOpenBoard={handleOpenBoard}
                    onDeleteBoard={handleDeleteBoard}
                    onCreateBoard={handleCreateBoard}
                />
            ) : (
                <React.Fragment>
                    {/* Top Navigation Bar */}
                    <div className="fixed top-0 left-0 right-0 h-16 bg-white/70 backdrop-blur-xl border-b border-white/40 z-[1000] flex items-center justify-between px-6 shadow-sm">
                        <div className="flex items-center gap-6">
                            <button 
                                onClick={handleBackToGallery}
                                className="flex items-center gap-2 text-gray-500 hover:text-blue-600 font-bold transition-all px-4 py-2 rounded-xl hover:bg-blue-50"
                            >
                                <i className="fas fa-chevron-left text-xs"></i>
                                <span>Gallery</span>
                            </button>
                            <div className="h-6 w-[1px] bg-gray-200"></div>
                            <h2 className="font-bold text-gray-800 text-lg truncate max-w-[200px]">{currentBoard?.name}</h2>
                        </div>
                        
                        <ModeToggle mode={mode} setMode={setMode} />

                        <div className="flex items-center gap-4">
                            <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest text-right leading-tight">
                                {lastSaved ? (
                                    <React.Fragment>
                                        <div className="text-green-500">Auto-saved</div>
                                        <div>{lastSaved.toLocaleTimeString()}</div>
                                    </React.Fragment>
                                ) : 'Saving...'}
                            </div>
                            <button className="w-10 h-10 rounded-2xl bg-gray-100/50 flex items-center justify-center text-gray-500 hover:bg-blue-50 hover:text-blue-600 transition-all border border-white/50">
                                <i className="fas fa-cog"></i>
                            </button>
                        </div>
                    </div>

                    {/* Infinite Canvas */}
                    <div className="canvas-container w-full h-full relative" data-name="canvas-container">
                        <canvas id="vision-board"></canvas>
                        <Canvas canvas={canvas} mode={mode} />
                    </div>

                    {/* UI Layers */}
                    <ZoomControls canvas={canvas} zoom={zoom} setZoom={setZoom} />
                    
                    <FloatingToolbar 
                        activeTool={activeTool} 
                        setActiveTool={setActiveTool}
                        canvas={canvas}
                        mode={mode}
                        onToggleWidgets={() => setShowWidgets(!showWidgets)}
                    />

                    {showWidgets && (
                        <div className="fixed top-20 right-6 z-[999] flex flex-col gap-6 max-h-[80vh] overflow-y-auto w-80 pr-2 scrollbar-hide" data-name="widgets-panel">
                            <HabitTracker canvas={canvas} />
                            <DailyPlanner canvas={canvas} />
                        </div>
                    )}

                    {selectedObject && showNodePanel && (
                        <NodePanel 
                            activeObject={selectedObject} 
                            canvas={canvas} 
                            onClose={() => setShowNodePanel(false)} 
                        />
                    )}
                </React.Fragment>
            )}
        </div>
    );
}

// Global error boundary for stability
class ErrorBoundary extends React.Component {
    constructor(props) { super(props); this.state = { hasError: false }; }
    static getDerivedStateFromError() { return { hasError: true }; }
    render() {
        if (this.state.hasError) {
            return (
                <div className="flex flex-col items-center justify-center h-screen bg-white p-8 text-center">
                    <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-6 text-2xl">
                        <i className="fas fa-exclamation-triangle"></i>
                    </div>
                    <h1 className="text-2xl font-bold mb-4">Workspace Error</h1>
                    <p className="text-gray-500 mb-8 max-w-md">The application encountered an unexpected state. Your work is safe in IndexedDB.</p>
                    <button onClick={() => window.location.reload()} className="bg-blue-600 text-white px-8 py-3 rounded-2xl font-bold">
                        Restart Workspace
                    </button>
                </div>
            );
        }
        return this.props.children;
    }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><App /></ErrorBoundary>);
