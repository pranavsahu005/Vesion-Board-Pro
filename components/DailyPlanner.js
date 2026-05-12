function DailyPlanner({ canvas }) {
    const [tasks, setTasks] = React.useState([
        { id: 1, time: '09:00', task: 'Most Important Task', done: false },
        { id: 2, time: '11:00', task: 'Follow up emails', done: true },
        { id: 3, time: '14:00', task: 'Project work', done: false }
    ]);
    const [intention, setIntention] = React.useState('');

    const addToCanvas = () => {
        if (!canvas) return;

        // Group to represent the Planner Card
        const cardRect = new fabric.Rect({
            width: 300,
            height: 450,
            fill: 'white',
            stroke: '#e5e7eb',
            strokeWidth: 1,
            rx: 20,
            ry: 20,
            shadow: '0 10px 15px -3px rgba(0,0,0,0.1)'
        });

        const header = new fabric.Rect({
            width: 300,
            height: 60,
            fill: '#3b82f6',
            rx: 20,
            ry: 20,
            top: 0
        });

        const title = new fabric.Text('Daily Planner', {
            left: 20,
            top: 18,
            fontSize: 20,
            fontWeight: 'bold',
            fill: 'white',
            fontFamily: 'Quicksand'
        });

        const dateText = new fabric.Text(new Date().toLocaleDateString(), {
            left: 20,
            top: 75,
            fontSize: 14,
            fill: '#6b7280',
            fontFamily: 'Quicksand'
        });

        const intentionLabel = new fabric.Text("Today's Intention", {
            left: 20,
            top: 110,
            fontSize: 12,
            fontWeight: 'bold',
            fill: '#3b82f6',
            fontFamily: 'Quicksand'
        });

        const intentionLine = new fabric.Line([20, 150, 280, 150], {
            stroke: '#e5e7eb',
            strokeWidth: 1
        });

        const group = new fabric.Group([cardRect, header, title, dateText, intentionLabel, intentionLine], {
            left: 100,
            top: 100,
            subTargetCheck: true,
            hasControls: true,
            name: 'DailyPlannerCard'
        });

        canvas.add(group);
        canvas.setActiveObject(group);
        canvas.renderAll();
    };

    return (
        <div className="daily-planner-widget bg-white p-6 rounded-3xl shadow-xl border border-gray-100" data-name="daily-planner">
            <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-gray-800 flex items-center gap-2">
                    <i className="fas fa-calendar-day text-blue-500"></i>
                    Daily Planner
                </h3>
            </div>
            
            <div className="space-y-4 mb-6">
                <div>
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Intention</label>
                    <input 
                        type="text" 
                        value={intention}
                        onChange={(e) => setIntention(e.target.value)}
                        placeholder="What's your focus today?"
                        className="w-full mt-1 p-2 bg-gray-50 rounded-xl text-sm border-none focus:ring-2 focus:ring-blue-500/20"
                    />
                </div>
                
                <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Priority Tasks</label>
                    {tasks.map(task => (
                        <div key={task.id} className="flex items-center gap-3 p-2 bg-gray-50 rounded-xl">
                            <div className={`w-4 h-4 rounded-full border-2 ${task.done ? 'bg-green-500 border-green-500' : 'border-gray-300'}`}></div>
                            <span className={`text-xs ${task.done ? 'text-gray-400 line-through' : 'text-gray-700'}`}>{task.task}</span>
                        </div>
                    ))}
                </div>
            </div>

            <button onClick={addToCanvas} className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold text-sm transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2">
                <i className="fas fa-plus-circle"></i>
                Add to Canvas
            </button>
        </div>
    );
}
