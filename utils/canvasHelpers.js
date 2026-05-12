function addImageToCanvas(canvas, imageUrl, options = {}) {
    try {
        fabric.Image.fromURL(imageUrl, (img) => {
            img.set({
                left: options.left || 100,
                top: options.top || 100,
                scaleX: options.scaleX || 1,
                scaleY: options.scaleY || 1,
                ...options
            });
            
            if (options.width) {
                img.scaleToWidth(options.width);
            } else if (options.height) {
                img.scaleToHeight(options.height);
            }
            
            canvas.add(img);
            canvas.renderAll();
            return img;
        });
    } catch (error) {
        console.error('Add image error:', error);
        return null;
    }
}

function addTextToCanvas(canvas, text, options = {}) {
    try {
        const textObj = new fabric.IText(text, {
            left: options.left || 100,
            top: options.top || 100,
            fontSize: options.fontSize || 20,
            fill: options.fill || '#000000',
            fontFamily: options.fontFamily || 'Arial',
            ...options
        });
        
        canvas.add(textObj);
        canvas.renderAll();
        return textObj;
    } catch (error) {
        console.error('Add text error:', error);
        return null;
    }
}

function setCanvasBackground(canvas, color) {
    try {
        canvas.setBackgroundColor(color, canvas.renderAll.bind(canvas));
        return true;
    } catch (error) {
        console.error('Set background error:', error);
        return false;
    }
}

function clearCanvas(canvas) {
    try {
        canvas.clear();
        canvas.backgroundColor = '#f0f0f0';
        canvas.renderAll();
        return true;
    } catch (error) {
        console.error('Clear canvas error:', error);
        return false;
    }
}

function exportCanvasAsImage(canvas, format = 'png') {
    try {
        const dataURL = canvas.toDataURL({
            format: format,
            quality: 1
        });
        return dataURL;
    } catch (error) {
        console.error('Export canvas error:', error);
        return null;
    }
}

function enableDrawingMode(canvas) {
    try {
        canvas.isDrawingMode = true;
        if (!canvas.freeDrawingBrush) {
            canvas.freeDrawingBrush = new fabric.PencilBrush(canvas);
        }
        canvas.freeDrawingBrush.width = 5;
        canvas.freeDrawingBrush.color = '#000000';
    } catch (error) {
        console.error('Enable drawing mode error:', error);
    }
}

function disableDrawingMode(canvas) {
    try {
        canvas.isDrawingMode = false;
    } catch (error) {
        console.error('Disable drawing mode error:', error);
    }
}