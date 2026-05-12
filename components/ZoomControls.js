function ZoomControls({ canvas, zoom, setZoom }) {
    const handleZoomIn = () => {
        if (!canvas) return;
        let newZoom = zoom * 1.1;
        if (newZoom > 8) newZoom = 8;
        canvas.setZoom(newZoom);
        setZoom(newZoom);
        canvas.renderAll();
    };

    const handleZoomOut = () => {
        if (!canvas) return;
        let newZoom = zoom * 0.9;
        if (newZoom < 0.1) newZoom = 0.1;
        canvas.setZoom(newZoom);
        setZoom(newZoom);
        canvas.renderAll();
    };

    const handleResetZoom = () => {
        if (!canvas) return;
        canvas.setZoom(1);
        canvas.viewportTransform[4] = 0;
        canvas.viewportTransform[5] = 0;
        setZoom(1);
        canvas.renderAll();
    };

    return (
        <div className="zoom-controls" data-name="zoom-controls">
            <button onClick={handleZoomIn} data-name="zoom-in">
                <div className="icon-zoom-in text-lg"></div>
            </button>
            <span className="zoom-level">{Math.round(zoom * 100)}%</span>
            <button onClick={handleZoomOut} data-name="zoom-out">
                <div className="icon-zoom-out text-lg"></div>
            </button>
            <button onClick={handleResetZoom} data-name="zoom-reset">
                <div className="icon-maximize text-lg"></div>
            </button>
        </div>
    );
}