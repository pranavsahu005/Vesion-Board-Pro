/**
 * Canvas.js - Phase 2 Infinite Canvas Component
 */

function Canvas({ canvas, mode }) {
    const handleDrop = React.useCallback(async (e) => {
        try {
            e.preventDefault();
            const files = Array.from(e.dataTransfer.files);
            
            for (const file of files) {
                const pointer = canvas.getPointer(e);
                
                if (file.type.startsWith('image/')) {
                    const reader = new FileReader();
                    reader.onload = (event) => {
                        fabric.Image.fromURL(event.target.result, (img) => {
                            img.set({
                                left: pointer.x,
                                top: pointer.y,
                                cornerStyle: 'circle',
                                cornerColor: '#3b82f6',
                                cornerSize: 10,
                                transparentCorners: false
                            });
                            img.scaleToWidth(200);
                            canvas.add(img);
                            canvas.setActiveObject(img);
                            canvas.renderAll();
                        });
                    };
                    reader.readAsDataURL(file);
                } else if (file.type === 'application/pdf') {
                    // Placeholder for PDF handling logic (Section 5)
                    const pdfNode = createBaseSmartNode({
                        left: pointer.x,
                        top: pointer.y,
                        fill: '#f1f5f9',
                        width: 200,
                        height: 260
                    });
                    pdfNode.set({ title: file.name, type: 'pdf' });
                    canvas.add(pdfNode);
                    canvas.renderAll();
                }
            }
        } catch (error) {
            console.error('Drop error:', error);
        }
    }, [canvas]);

    const handleDragOver = React.useCallback((e) => {
        e.preventDefault();
    }, []);

    React.useEffect(() => {
        if (canvas) {
            const canvasElement = canvas.getElement().parentElement;
            canvasElement.addEventListener('drop', handleDrop);
            canvasElement.addEventListener('dragover', handleDragOver);

            return () => {
                canvasElement.removeEventListener('drop', handleDrop);
                canvasElement.removeEventListener('dragover', handleDragOver);
            };
        }
    }, [canvas, handleDrop, handleDragOver]);

    return null;
}
