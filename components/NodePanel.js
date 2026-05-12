function NodePanel({ activeObject, canvas, onClose }) {
    const [activeTab, setActiveTab] = React.useState('content');
    const [notes, setNotes] = React.useState('');
    const [tasks, setTasks] = React.useState([]);
    const [newTask, setNewTask] = React.useState('');

    React.useEffect(() => {
        if (activeObject) {
            setNotes(activeObject.notes || '');
            setTasks(activeObject.tasks || []);
        }
    }, [activeObject]);

    const saveObjectData = () => {
        if (activeObject) {
            activeObject.set({
                notes: notes,
                tasks: tasks
            });
            canvas.fire('object:modified', { target: activeObject });
            canvas.renderAll();
        }
    };

    const addTask = () => {
        if (newTask.trim()) {
            const updatedTasks = [...tasks, { id: Date.now(), text: newTask, done: false }];
            setTasks(updatedTasks);
            setNewTask('');
            activeObject.set('tasks', updatedTasks);
            canvas.fire('object:modified', { target: activeObject });
        }
    };

    const toggleTask = (taskId) => {
        const updatedTasks = tasks.map(t => t.id === taskId ? { ...t, done: !t.done } : t);
        setTasks(updatedTasks);
        activeObject.set('tasks', updatedTasks);
        canvas.fire('object:modified', { target: activeObject });
    };

    const deleteTask = (taskId) => {
        const updatedTasks = tasks.filter(t => t.id !== taskId);
        setTasks(updatedTasks);
        activeObject.set('tasks', updatedTasks);
        canvas.fire('object:modified', { target: activeObject });
    };

    if (!activeObject) return null;

    return (
        <div className="node-panel fixed top-16 right-4 bottom-20 w-80 bg-white/90 backdrop-blur-lg shadow-2xl rounded-3xl border border-white/20 z-[1001] flex flex-col overflow-hidden animate-slide-in-right" data-name="node-panel">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <h3 className="font-bold text-gray-800">Node Properties</h3>
                <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
                    <i className="fas fa-times"></i>
                </button>
            </div>

            <div className="flex border-b border-gray-100">
                {['content', 'notes', 'tasks', 'media'].map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider transition-all ${
                            activeTab === tab ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-400'
                        }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <div className="flex-1 overflow-y-auto p-6">
                {activeTab === 'content' && (
                    <div className="space-y-4">
                        <div>
                            <label className="text-xs font-bold text-gray-400 uppercase">Object Type</label>
                            <p className="text-gray-800 capitalize">{activeObject.type}</p>
                        </div>
                        <div>
                            <label className="text-xs font-bold text-gray-400 uppercase">Dimensions</label>
                            <p className="text-gray-800">{Math.round(activeObject.width * activeObject.scaleX)} x {Math.round(activeObject.height * activeObject.scaleY)} px</p>
                        </div>
                        {activeObject.type === 'i-text' && (
                            <div>
                                <label className="text-xs font-bold text-gray-400 uppercase">Font Family</label>
                                <p className="text-gray-800">{activeObject.fontFamily}</p>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'notes' && (
                    <div className="h-full flex flex-col">
                        <textarea
                            value={notes}
                            onChange={(e) => {
                                setNotes(e.target.value);
                                activeObject.set('notes', e.target.value);
                                canvas.fire('object:modified', { target: activeObject });
                            }}
                            placeholder="Add detailed notes about this node..."
                            className="w-full flex-1 p-3 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-blue-500/20 text-sm resize-none"
                        ></textarea>
                    </div>
                )}

                {activeTab === 'tasks' && (
                    <div className="space-y-4">
                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={newTask}
                                onChange={(e) => setNewTask(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && addTask()}
                                placeholder="Add a task..."
                                className="flex-1 text-sm p-2 bg-gray-50 rounded-lg border-none focus:ring-2 focus:ring-blue-500/20"
                            />
                            <button onClick={addTask} className="bg-blue-600 text-white w-8 h-8 rounded-lg flex items-center justify-center">
                                <i className="fas fa-plus text-xs"></i>
                            </button>
                        </div>
                        <div className="space-y-2">
                            {tasks.map(task => (
                                <div key={task.id} className="flex items-center justify-between group">
                                    <div className="flex items-center gap-3">
                                        <button 
                                            onClick={() => toggleTask(task.id)}
                                            className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                                                task.done ? 'bg-green-500 border-green-500' : 'border-gray-300'
                                            }`}
                                        >
                                            {task.done && <i className="fas fa-check text-[10px] text-white"></i>}
                                        </button>
                                        <span className={`text-sm ${task.done ? 'text-gray-400 line-through' : 'text-gray-700'}`}>
                                            {task.text}
                                        </span>
                                    </div>
                                    <button onClick={() => deleteTask(task.id)} className="text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all">
                                        <i className="fas fa-times text-xs"></i>
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'media' && (
                    <div className="text-center py-12">
                        <i className="fas fa-photo-video text-3xl text-gray-200 mb-4"></i>
                        <p className="text-sm text-gray-400">Media attachments coming in Sprint 3</p>
                    </div>
                )}
            </div>
            
            <div className="p-6 bg-gray-50/50 border-t border-gray-100">
                <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    <i className="fas fa-history"></i>
                    <span>Last edited: {activeObject.updatedAt ? new Date(activeObject.updatedAt).toLocaleTimeString() : 'Just now'}</span>
                </div>
            </div>
        </div>
    );
}
