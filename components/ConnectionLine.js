function ConnectionLine({ canvas }) {
    React.useEffect(() => {
        if (!canvas) return;

        canvas.on('mouse:down', (opt) => {
            const pointer = canvas.getPointer(opt.e);
            const target = canvas.findTarget(opt.e);

            if (canvas.smartNodeConnectMode && target && target.nodeId) {
                if (canvas.connectingNode && canvas.connectingNode !== target) {
                    connectNodes(canvas, canvas.connectingNode, target);
                    canvas.smartNodeConnectMode = false;
                    canvas.connectingNode = null;
                }
            }
        });

        return () => {
            canvas.off('mouse:down');
        };
    }, [canvas]);

    return null;
}