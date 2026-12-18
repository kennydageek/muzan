const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createMover } = require('../movement');

function fixture() {
    const area = { x: -1200, y: 25, width: 1200, height: 800 };
    const bounds = { x: -900, y: 100, width: 600, height: 600 };
    const win = {
        isDestroyed: () => false, isVisible: () => true, isMinimized: () => false,
        getBounds: () => bounds, setPosition: (x, y) => Object.assign(bounds, { x, y })
    };
    let clock = 0;
    const move = createMover(() => win, () => area, () => clock);
    return { bounds, move, advance: () => { clock += 33; } };
}

test('no drift when key-up is lost, duplicate events are ignored and repeats still move', async () => {
    const { bounds, move, advance } = fixture();
    move([1,0], 'Right');
    move([1,0], 'Right');
    assert.equal(bounds.x, -884);
    advance();
    move([1,0], 'Right');
    await new Promise(resolve => setTimeout(resolve, 100));
    assert.equal(bounds.x, -868);
});

test('held movement stops at each work area edge on a secondary display', () => {
    const { bounds, move, advance } = fixture();
    for (const [dx, dy, x, y] of [[-1,0,-1200,100],[0,-1,-1200,25],[1,0,-600,25],[0,1,-600,225]]) {
        for (let i = 0; i < 100; i++) {
            advance();
            move([dx,dy], dx + ',' + dy);
        }
        assert.deepEqual([bounds.x,bounds.y],[x,y]);
    }
});

test('focus recovers an off-screen window and keeps oversized windows reachable', () => {
    const { bounds, move } = fixture();
    Object.assign(bounds, { x: -100, y: 900, height: 900 });
    move([0,0], 'focus');
    assert.deepEqual([bounds.x,bounds.y],[-600,25]);
});
