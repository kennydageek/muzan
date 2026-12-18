const mac = process.platform === 'darwin';
const labels = {
    listen: 'Listen / stop and answer', answer: 'Answer', screenshot: 'Capture and solve',
    multi: 'Add screenshot', reset: 'Reset / cancel', toggleWindow: 'Show / hide', focusWindow: 'Focus Muzan',
    scrollUp: 'Scroll up', scrollDown: 'Scroll down',
    opacityDown: 'Decrease opacity', opacityUp: 'Increase opacity',
    moveUp: 'Move up', moveDown: 'Move down', moveLeft: 'Move left', moveRight: 'Move right',
    quit: 'Quit Muzan'
};
const defaults = {
    listen: 'Alt+L', answer: 'Alt+Enter', screenshot: 'Alt+S',
    multi: 'Alt+A', reset: 'Alt+R', toggleWindow: 'Alt+H', focusWindow: 'Alt+F',
    scrollUp: 'Alt+K', scrollDown: 'Alt+J', opacityDown: 'Alt+[',
    opacityUp: 'Alt+]',
    moveUp: 'Alt+Up', moveDown: 'Alt+Down', moveLeft: 'Alt+Left', moveRight: 'Alt+Right',
    quit: 'Alt+Q'
};
function display(value) {
    return mac ? value.replace('Alt', 'Option') : value;
}

module.exports = { labels, defaults, display };
