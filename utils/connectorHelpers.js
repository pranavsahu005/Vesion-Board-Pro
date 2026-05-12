/**
 * connectorHelpers.js - Phase 2 Robust Node Connection System
 */

/**
 * Create a connector between two nodes
 */
function createConnector(canvas, fromNode, toNode, options = {}) {
    if (!fromNode || !toNode) return null;

    const p1 = fromNode.getCenterPoint();
    const p2 = toNode.getCenterPoint();

    const line = new fabric.Line([p1.x, p1.y, p2.x, p2.y], {
        stroke: options.color || '#cbd5e1',
        strokeWidth: options.width || 2,
        selectable: true,
        evented: true,
        type: 'connector',
        fromNode: fromNode,
        toNode: toNode,
        strokeDashArray: options.style === 'dashed' ? [5, 5] : null,
        hoverCursor: 'pointer'
    });

    // Custom properties
    line.set({
        id: `conn_${Date.now()}`,
        connectorType: options.type || 'straight',
        label: options.label || ''
    });

    const updateConnector = () => {
        const c1 = fromNode.getCenterPoint();
        const c2 = toNode.getCenterPoint();
        line.set({ x1: c1.x, y1: c1.y, x2: c2.x, y2: c2.y });
        line.setCoords();
        canvas.renderAll();
    };

    // Attach listeners
    fromNode.on('moving', updateConnector);
    toNode.on('moving', updateConnector);
    fromNode.on('scaling', updateConnector);
    toNode.on('scaling', updateConnector);

    canvas.add(line);
    line.sendToBack();
    return line;
}

/**
 * Initialize Manual Connection Drawing Mode
 */
function initConnectorDrawing(canvas, onComplete) {
    let line = null;
    let fromNode = null;
    let isDrawing = false;

    const onMouseDown = (opt) => {
        const target = opt.target;
        if (target && target.type !== 'connector') {
            isDrawing = true;
            fromNode = target;
            const pointer = canvas.getPointer(opt.e);
            line = new fabric.Line([pointer.x, pointer.y, pointer.x, pointer.y], {
                stroke: '#3b82f6',
                strokeWidth: 2,
                strokeDashArray: [5, 5],
                selectable: false,
                evented: false
            });
            canvas.add(line);
        }
    };

    const onMouseMove = (opt) => {
        if (!isDrawing || !line) return;
        const pointer = canvas.getPointer(opt.e);
        line.set({ x2: pointer.x, y2: pointer.y });
        canvas.renderAll();
    };

    const onMouseUp = (opt) => {
        if (!isDrawing) return;
        isDrawing = false;
        const target = opt.target;
        
        canvas.remove(line);
        if (target && target !== fromNode && target.type !== 'connector') {
            createConnector(canvas, fromNode, target);
            if (onComplete) onComplete();
        }
        
        line = null;
        fromNode = null;
    };

    canvas.on('mouse:down', onMouseDown);
    canvas.on('mouse:move', onMouseMove);
    canvas.on('mouse:up', onMouseUp);

    return () => {
        canvas.off('mouse:down', onMouseDown);
        canvas.off('mouse:move', onMouseMove);
        canvas.off('mouse:up', onMouseUp);
    };
}
