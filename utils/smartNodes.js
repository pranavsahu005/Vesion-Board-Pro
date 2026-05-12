function createSmartNode(canvas, options) {
    const group = new fabric.Group([], {
        left: options.left || 100,
        top: options.top || 100,
        ...options
    });

    const rect = new fabric.Rect({
        width: 200,
        height: 120,
        fill: 'white',
        stroke: options.color || '#333',
        strokeWidth: 2,
        rx: 8,
        ry: 8
    });

    const text = new fabric.IText(options.text || 'Smart Node', {
        fontSize: 16,
        fill: '#333',
        top: 10,
        left: 10
    });

    group.addWithUpdate(rect);
    group.addWithUpdate(text);
    group.nodeId = `node_${Date.now()}`;
    group.connections = [];

    canvas.add(group);
    return group;
}

function connectNodes(canvas, node1, node2, options = {}) {
    const line = new fabric.Line([
        node1.left + node1.width / 2,
        node1.top + node1.height / 2,
        node2.left + node2.width / 2,
        node2.top + node2.height / 2
    ], {
        stroke: options.color || '#666',
        strokeWidth: 2,
        selectable: false,
        evented: false
    });

    canvas.add(line);
    canvas.sendToBack(line);

    node1.connections.push({ target: node2.nodeId, line });
    node2.connections.push({ target: node1.nodeId, line });

    return line;
}

function updateConnections(canvas, node) {
    if (!node.connections) return;

    node.connections.forEach(conn => {
        const targetNode = canvas.getObjects().find(obj => obj.nodeId === conn.target);
        if (targetNode && conn.line) {
            conn.line.set({
                x1: node.left + node.width / 2,
                y1: node.top + node.height / 2,
                x2: targetNode.left + targetNode.width / 2,
                y2: targetNode.top + targetNode.height / 2
            });
        }
    });
    canvas.renderAll();
}