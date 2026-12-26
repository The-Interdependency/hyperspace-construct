'use strict';

// Coordinates are in a parent-local chart. The third coordinate counts layers;
// metric axial pitch is unspecified. A pure axial direction needs no pitch.
function frameSpace(center = {x:0,y:0}) {
  return {x:center.x, y:center.y, layer:0};
}
function layer(parentSpace, childSpace, ordinal, turn, depth) {
  const space = {x:childSpace.x, y:childSpace.y, layer:ordinal + childSpace.layer};
  const dx = space.x - parentSpace.x, dy = space.y - parentSpace.y;
  const dz = space.layer - parentSpace.layer;
  const planar = dx || dy ? (Math.atan2(dx,-dy)/(2*Math.PI)+1)%1 : null;
  const heading = turn && 2*Math.PI*turn[0]/turn[1];
  const mark = turn && {x:space.x+Math.sin(heading),y:space.y-Math.cos(heading),layer:space.layer};
  return {radius:1, ordinal, parentSpace, space, entryRay:{dx,dy,layers:dz,planarTurn:planar},
    carrierTurn:turn, mark, radialDepth:depth};
}
module.exports = {frameSpace,layer};
