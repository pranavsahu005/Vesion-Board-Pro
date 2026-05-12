function SmartNode({ canvas, mode }) {
    const addSmartNode = () => {
        if (!canvas) return;

        const nodeColor = mode === 'life' ? '#ec4899' : '#3b82f6';
        const node = createSmartNode(canvas, {
            left: 200,
            top: 200,
            text: mode === 'life' ? 'Life Goal' : 'Flow Step',
            color: nodeColor
        });

        // Enable connection mode on double-click
        node.on('mousedblclick', () => {
            canvas.smartNodeConnectMode = true;
            canvas.connectingNode = node;
        });

        // Update connections on move
        node.on('moving', () => {
            updateConnections(canvas, node);
        });

        canvas.renderAll();
    };

    return (
        <button onClick={addSmartNode} className="tool-button" data-name="add-smart-node">
            <div className="icon-box text-lg"></div>
            <span>Smart Node</span>
        </button>
    );
}