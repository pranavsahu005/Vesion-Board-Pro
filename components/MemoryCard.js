function createMemoryCard(canvas, options) {
    const { type, url, title, date, location } = options;

    const cardRect = new fabric.Rect({
        width: 300,
        height: 380,
        fill: 'white',
        stroke: '#f3f4f6',
        strokeWidth: 1,
        rx: 15,
        ry: 15,
        shadow: '0 4px 6px -1px rgba(0,0,0,0.1)'
    });

    const items = [cardRect];

    if (type === 'photo' && url) {
        fabric.Image.fromURL(url, (img) => {
            img.set({
                top: 15,
                left: 15,
                scaleX: 270 / img.width,
                scaleY: 270 / img.width // Maintain ratio roughly
            });
            
            // Limit image height
            if (img.height * img.scaleY > 250) {
                img.scaleY = 250 / img.height;
            }

            const titleText = new fabric.Text(title || 'Moment', {
                left: 15,
                top: img.top + (img.height * img.scaleY) + 15,
                fontSize: 18,
                fontWeight: 'bold',
                fontFamily: 'Quicksand'
            });

            const dateText = new fabric.Text(date || new Date().toLocaleDateString(), {
                left: 15,
                top: titleText.top + 25,
                fontSize: 12,
                fill: '#9ca3af',
                fontFamily: 'Quicksand'
            });

            const group = new fabric.Group([cardRect, img, titleText, dateText], {
                left: options.left || 100,
                top: options.top || 100,
                name: 'MemoryCard'
            });

            canvas.add(group);
            canvas.renderAll();
        });
    }
}

// React component wrapper for UI
function MemoryCardTool({ canvas }) {
    const handleAddPhoto = () => {
        const url = prompt('Enter image URL:', 'https://images.unsplash.com/photo-1506744038136-46273834b3fb');
        if (url) {
            createMemoryCard(canvas, {
                type: 'photo',
                url: url,
                title: 'Beautiful Memory',
                left: 200,
                top: 200
            });
        }
    };

    return (
        <div className="memory-card-tool fixed bottom-24 left-1/2 -translate-x-1/2 bg-white p-4 rounded-3xl shadow-2xl flex gap-4 z-[1001]" data-name="memory-card-tool">
            <button onClick={handleAddPhoto} className="flex flex-col items-center gap-1 group">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <i className="fas fa-camera"></i>
                </div>
                <span className="text-[10px] font-bold text-gray-400 uppercase">Photo</span>
            </button>
            {/* Other memory card types will be added here */}
        </div>
    );
}
