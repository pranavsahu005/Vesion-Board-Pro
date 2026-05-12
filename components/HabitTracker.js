function HabitTracker({ canvas }) {
    const [habits, setHabits] = React.useState([
        { id: 1, name: 'Morning Exercise', streak: 7, color: '#f87171' },
        { id: 2, name: 'Reading', streak: 3, color: '#60a5fa' },
        { id: 3, name: 'Meditation', streak: 5, color: '#34d399' }
    ]);

    const addToCanvas = () => {
        if (!canvas) return;

        const cardRect = new fabric.Rect({
            width: 320,
            height: 380,
            fill: 'white',
            stroke: '#e5e7eb',
            strokeWidth: 1,
            rx: 20,
            ry: 20,
            shadow: '0 10px 15px -3px rgba(0,0,0,0.1)'
        });

        const header = new fabric.Rect({
            width: 320,
            height: 60,
            fill: '#ec4899', // Pink theme for life mode habits
            rx: 20,
            ry: 20,
            top: 0
        });

        const title = new fabric.Text('Habit Tracker', {
            left: 20,
            top: 18,
            fontSize: 20,
            fontWeight: 'bold',
            fill: 'white',
            fontFamily: 'Quicksand'
        });

        const groupItems = [cardRect, header, title];

        habits.forEach((habit, index) => {
            const yOffset = 80 + (index * 70);
            
            const habitLabel = new fabric.Text(habit.name, {
                left: 20,
                top: yOffset,
                fontSize: 14,
                fontWeight: 'bold',
                fill: '#374151',
                fontFamily: 'Quicksand'
            });

            const streakText = new fabric.Text(`🔥 ${habit.streak} day streak`, {
                left: 20,
                top: yOffset + 20,
                fontSize: 12,
                fill: habit.color,
                fontFamily: 'Quicksand'
            });

            // Mini grid for 7 days
            for (let i = 0; i < 7; i++) {
                const circle = new fabric.Circle({
                    left: 150 + (i * 22),
                    top: yOffset + 5,
                    radius: 8,
                    fill: i < habit.streak ? habit.color : '#f3f4f6',
                    stroke: '#e5e7eb',
                    strokeWidth: 1
                });
                groupItems.push(circle);
            }

            groupItems.push(habitLabel, streakText);
        });

        const group = new fabric.Group(groupItems, {
            left: 500,
            top: 100,
            name: 'HabitTrackerCard'
        });

        canvas.add(group);
        canvas.setActiveObject(group);
        canvas.renderAll();
    };

    return (
        <div className="habit-tracker-widget bg-white p-6 rounded-3xl shadow-xl border border-gray-100" data-name="habit-tracker">
            <h3 className="font-bold text-gray-800 flex items-center gap-2 mb-6">
                <i className="fas fa-fire text-orange-500"></i>
                Habit Tracker
            </h3>
            
            <div className="space-y-4 mb-6">
                {habits.map(habit => (
                    <div key={habit.id} className="p-3 bg-gray-50 rounded-2xl flex items-center justify-between">
                        <div>
                            <p className="font-bold text-sm text-gray-700">{habit.name}</p>
                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                                Streak: <span style={{ color: habit.color }}>{habit.streak} days</span>
                            </p>
                        </div>
                        <div className="flex gap-1">
                            {[1,2,3,4,5].map(i => (
                                <div key={i} className={`w-3 h-3 rounded-full ${i <= habit.streak ? 'bg-orange-400' : 'bg-gray-200'}`}></div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <button onClick={addToCanvas} className="w-full py-3 bg-pink-500 hover:bg-pink-600 text-white rounded-2xl font-bold text-sm transition-all shadow-lg shadow-pink-200 flex items-center justify-center gap-2">
                <i className="fas fa-plus-circle"></i>
                Add to Canvas
            </button>
        </div>
    );
}
