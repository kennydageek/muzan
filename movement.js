// One step per keyboard event. Holding a key uses OS auto-repeat, so a lost
// key-up event can never leave a timer driving the window across the screen.
function createMover(getWindow, getWorkArea, now = () => performance.now()) {
    let previousKey;
    let previousTime = -Infinity;
    return function move([dx, dy], keycode) {
        const win = getWindow();
        if (!win || win.isDestroyed() || !win.isVisible() || win.isMinimized()) return;
        const time = now();
        // The global accelerator and native hook can report the same press.
        if (keycode === previousKey && time - previousTime < 14) return;
        previousKey = keycode;
        previousTime = time;

        const bounds = win.getBounds();
        const area = getWorkArea(bounds);
        const clamp = (value, min, space) => Math.max(min, Math.min(value, min + space));
        const x = clamp(bounds.x + dx * 16, area.x, area.width - bounds.width);
        const y = clamp(bounds.y + dy * 16, area.y, area.height - bounds.height);
        if (x !== bounds.x || y !== bounds.y) win.setPosition(x, y);
    };
}

module.exports = { createMover };
