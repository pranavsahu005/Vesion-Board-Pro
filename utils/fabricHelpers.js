/**
 * fabricHelpers.js - Phase 2 Advanced Canvas Helpers
 */

// Global Canvas Constants
const INFINITE_SIZE = 100000;
const VIEWPORT_BUFFER = 200;

/**
 * Initialize Infinite Canvas Settings
 */
function initInfiniteCanvas(canvas) {
    canvas.set({
        backgroundColor: '#f8f8f8',
        selection: true,
        preserveObjectStacking: true,
        stopContextMenu: true,
        fireRightClick: true,
        objectCaching: true // Enable caching for performance
    });

    // Virtual boundary (informational)
    canvas.virtualWidth = INFINITE_SIZE;
    canvas.virtualHeight = INFINITE_SIZE;
}

/**
 * Viewport Culling Logic
 * Hides objects outside the visible area + buffer to maintain 60FPS
 */
function applyViewportCulling(canvas) {
    const vpt = canvas.viewportTransform;
    const zoom = canvas.getZoom();
    
    // Calculate visible bounds in canvas coordinates
    const left = -vpt[4] / zoom;
    const top = -vpt[5] / zoom;
    const width = window.innerWidth / zoom;
    const height = window.innerHeight / zoom;

    canvas.forEachObject(obj => {
        // Don't cull connectors as they might span long distances
        if (obj.type === 'connector') {
            obj.visible = true;
            return;
        }

        const bound = obj.getBoundingRect(true, true);
        const isVisible = (
            bound.left + bound.width > left - VIEWPORT_BUFFER &&
            bound.left < left + width + VIEWPORT_BUFFER &&
            bound.top + bound.height > top - VIEWPORT_BUFFER &&
            bound.top < top + height + VIEWPORT_BUFFER
        );
        
        obj.visible = isVisible;
    });
}

/**
 * Smart Node Base Creation
 */
function createBaseSmartNode(options = {}) {
    const defaults = {
        left: 0,
        top: 0,
        width: 250,
        height: 150,
        fill: '#ffffff',
        rx: 16,
        ry: 16,
        shadow: new fabric.Shadow({
            color: 'rgba(0,0,0,0.1)',
            blur: 10,
            offsetX: 0,
            offsetY: 4
        }),
        strokeWidth: 0
    };

    const rect = new fabric.Rect({ ...defaults, ...options });
    
    // Custom properties for Phase 2 Smart Node
    rect.set({
        nodeId: `node_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        notes: '',
        tasks: [],
        links: [],
        media: [],
        tags: [],
        isSmartNode: true
    });

    return rect;
}

/**
 * Zoom to Point Helper
 */
function handleZoom(canvas, opt) {
    const delta = opt.e.deltaY;
    let zoom = canvas.getZoom();
    zoom *= 0.999 ** delta;
    if (zoom > 8) zoom = 8;
    if (zoom < 0.1) zoom = 0.1;
    canvas.zoomToPoint({ x: opt.e.offsetX, y: opt.e.offsetY }, zoom);
    opt.e.preventDefault();
    opt.e.stopPropagation();
    return zoom;
}
