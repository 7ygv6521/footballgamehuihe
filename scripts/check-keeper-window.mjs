import assert from 'node:assert/strict';
import {keeperTouchAt} from '../src/game/keeper-contact.js';
const keeper={x:2,y:38.514706010833365};
// Former match: the ball was awarded to a keeper over ten metres away after 12 ms.
assert.equal(keeperTouchAt(keeper,{x:8.36412484383885,y:46.74257665782173,z:.0292},.012282),null);
const ball={x:keeper.x+2.5,y:keeper.y,z:.6};
assert.equal(keeperTouchAt(keeper,ball,.012),null);
const at=keeperTouchAt(keeper,ball,.23);
assert.ok(at&&Math.abs(Math.hypot(at.x-ball.x,at.y-ball.y)-1)<1e-7);
assert.equal(keeperTouchAt(keeper,{...ball,z:2.4},1),null);
assert.deepEqual(keeperTouchAt(keeper,{...keeper,z:.5},0),keeper);
