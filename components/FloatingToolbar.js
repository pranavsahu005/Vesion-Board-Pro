/**
 * FloatingToolbar.js - Phase 2 Premium Glassmorphism Toolbar
 */

function FloatingToolbar({ activeTool, setActiveTool, canvas, mode, onToggleWidgets }) {
    const [showColorPicker, setShowColorPicker] = React.useState(false);
    const [showTextOptions, setShowTextOptions] = React.useState(false);
    const [showMediaLibrary, setShowMediaLibrary] = React.useState(false);
    const fileInputRef = React.useRef(null);

    // Section 17: Life Canvas Toolbar
    const lifeTools = [
        { id: 'select', icon: 'fas fa-mouse-pointer', label: 'Select' },
        { id: 'image', icon: 'fas fa-camera', label: 'Photo/Video' },
        { id: 'text', icon: 'fas fa-font', label: 'Text' },
        { id: 'journal', icon: 'fas fa-book', label: 'Journal' },
        { id: 'habit', icon: 'fas fa-check-circle', label: 'Habit Tracker' },
        { id: 'planner', icon: 'fas fa-calendar-alt', label: 'Daily Planner' },
        { id: 'sticker', icon: 'fas fa-star', label: 'Stickers' },
        { id: 'gif', icon: 'fas fa-file-video', label: 'GIF' },
        { id: 'draw', icon: 'fas fa-pencil-alt', label: 'Draw' },
        { id: 'connect', icon: 'fas fa-link', label: 'Connect' },
        { id: 'shape', icon: 'fas fa-shapes', label: 'Shape' },
        { id: 'background', icon: 'fas fa-palette', label: 'Background' },
        { id: 'delete', icon: 'fas fa-eraser', label: 'Erase' },
        { id: 'more', icon: 'fas fa-ellipsis-h', label: 'More' }
    ];

    // Section 18: Flow Map Toolbar
    const flowTools = [
        { id: 'select', icon: 'fas fa-mouse-pointer', label: 'Select' },
        { id: 'rect', icon: 'fas fa-square', label: 'Process Rectangle' },
        { id: 'diamond', icon: 'fas fa-rhombus', label: 'Decision Diamond' },
        { id: 'rounded-rect', icon: 'fas fa-window-minimize', label: 'Start/End' },
        { id: 'parallelogram', icon: 'fas fa-vector-square', label: 'Data' },
        { id: 'cylinder', icon: 'fas fa-database', label: 'Database' },
        { id: 'document', icon: 'fas fa-file-alt', label: 'Document' },
        { id: 'cloud', icon: 'fas fa-cloud', label: 'Cloud' },
        { id: 'text', icon: 'fas fa-font', label: 'Label' },
        { id: 'code', icon: 'fas fa-code', label: 'Code Block' },
        { id: 'connect', icon: 'fas fa-long-arrow-alt-right', label: 'Connect' },
        { id: 'swimlane', icon: 'fas fa-stream', label: 'Swimlane' },
        { id: 'api', icon: 'fas fa-network-wired', label: 'API Card' },
        { id: 'component', icon: 'fas fa-cube', label: 'Component Box' },
        { id: 'sticky', icon: 'fas fa-sticky-note', label: 'Sticky Note' },
        { id: 'more', icon: 'fas fa-ellipsis-h', label: 'More' }
    ];

    const currentTools = mode === 'life' ? lifeTools : flowTools;

    const handleToolClick = (toolId) => {
        if (toolId === 'delete') {
            const activeObjects = canvas.getActiveObjects();
            activeObjects.forEach(obj => canvas.remove(obj));
            canvas.discardActiveObject().renderAll();
            return;
        }

        if (toolId === 'habit' || toolId === 'planner') {
            if (onToggleWidgets) onToggleWidgets();
            return;
        }

        if (toolId === 'journal') {
            if (canvas) {
                const center = canvas.getCenter();
                const journalNode = createBaseSmartNode({
                    left: center.left - 125,
                    top: center.top - 100,
                    fill: '#fff7ed', // Warm journal color
                    width: 250,
                    height: 200
                });
                journalNode.set({ 
                    title: 'New Journal Entry',
                    notes: 'Write your thoughts here...',
                    type: 'journal'
                });
                canvas.add(journalNode);
                canvas.setActiveObject(journalNode);
                canvas.renderAll();
            }
            return;
        }

        if (toolId === 'image') {
            fileInputRef.current.click();
            return;
        }

        // Toggle state
        setActiveTool(toolId === activeTool ? 'select' : toolId);
        
        // Handle Panels
        setShowMediaLibrary(['sticker', 'gif'].includes(toolId));
        setShowColorPicker(toolId === 'background');
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file && canvas) {
            const reader = new FileReader();
            reader.onload = (event) => {
                fabric.Image.fromURL(event.target.result, (img) => {
                    img.scaleToWidth(200);
                    canvas.add(img);
                    canvas.renderAll();
                });
            };
            reader.readAsDataURL(file);
        }
        e.target.value = '';
    };

    return (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[1001] flex flex-col items-center gap-4">
            {/* Tool Panels */}
            {showColorPicker && (
                <div className="glass-panel p-6 rounded-3xl mb-4 shadow-xl border border-white/40">
                    <BackgroundPicker canvas={canvas} onClose={() => setShowColorPicker(false)} />
                </div>
            )}

            {showMediaLibrary && (
                <div className="glass-panel p-6 rounded-3xl mb-4 shadow-xl border border-white/40 w-[480px]">
                    <MediaLibrary canvas={canvas} onClose={() => setShowMediaLibrary(false)} />
                </div>
            )}

            {/* Main Toolbar Pill */}
            <div className="bg-white/70 backdrop-blur-2xl px-3 py-3 rounded-[32px] border border-white/40 shadow-2xl flex items-center gap-1.5">
                {currentTools.map(tool => (
                    <button
                        key={tool.id}
                        onClick={() => handleToolClick(tool.id)}
                        className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 group relative ${
                            activeTool === tool.id 
                            ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
                            : 'text-gray-500 hover:bg-white hover:text-blue-600 shadow-sm'
                        }`}
                        title={tool.label}
                    >
                        <i className={`${tool.icon} text-sm`}></i>
                        
                        {/* Tooltip */}
                        <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-gray-800 text-white text-[10px] font-bold rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                            {tool.label}
                        </span>
                    </button>
                ))}
                
                <input 
                    type="file"
                    ref={fileInputRef}
                    onChange={handleImageUpload}
                    className="hidden"
                    accept="image/*"
                />
            </div>

            {/* Sub-tool Options Panels */}
            {activeTool === 'text' && (
                <div className="glass-panel p-6 rounded-3xl mt-4 shadow-xl border border-white/40 min-w-[300px]">
                    <TextTool canvas={canvas} />
                </div>
            )}

            {activeTool === 'draw' && (
                <div className="glass-panel p-6 rounded-3xl mt-4 shadow-xl border border-white/40 min-w-[250px]">
                    <DrawingTool canvas={canvas} />
                </div>
            )}

            {['shape', 'rect', 'diamond', 'rounded-rect', 'parallelogram', 'cylinder', 'document', 'cloud'].includes(activeTool) && (
                <div className="glass-panel p-6 rounded-3xl mt-4 shadow-xl border border-white/40 min-w-[250px]">
                    <ShapeTool canvas={canvas} activeTool={activeTool} />
                </div>
            )}
        </div>
    );
}
