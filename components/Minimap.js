function Minimap({ canvas }) {
    const minimapRef = React.useRef(null);
    const [viewport, setViewport] = React.useState({ x: 0, y: 0, width: 100, height: 100 });

    React.useEffect(() => {
        if (!canvas) return;

        const updateMinimap = () => {
            const vpt = canvas.viewportTransform;
            const zoom = canvas.getZoom();
            setViewport({
                x: -vpt[4] / zoom / 10,
                y: -vpt[5] / zoom / 10,
                width: canvas.width / zoom / 10,
                height: canvas.height / zoom / 10
            });
        };

        canvas.on('after:render', updateMinimap);
        updateMinimap();

        return () => {
            canvas.off('after:render', updateMinimap);
        };
    }, [canvas]);

    return (
        <div className="minimap" ref={minimapRef} data-name="minimap">
            <svg width="150" height="100" viewBox="0 0 1000 700">
                <rect width="1000" height="700" fill="#f0f0f0" stroke="#ccc" strokeWidth="2"/>
                <rect
                    x={viewport.x}
                    y={viewport.y}
                    width={viewport.width}
                    height={viewport.height}
                    fill="rgba(59, 130, 246, 0.2)"
                    stroke="#3b82f6"
                    strokeWidth="2"
                />
            </svg>
        </div>
    );
}