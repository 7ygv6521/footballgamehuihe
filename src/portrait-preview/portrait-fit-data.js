// Preview-only anchors, measured against the opaque lower jaw silhouette of
// each 128×128 portrait cell. Formal matches still use their V5.22 anchor.
export const JAW_ANCHORS=[
 [[50,106],[52,101],[51,103],[52,107],[52,109],[51,108],[52,110],[53,111],
  [50,105],[51,107],[53,104],[52,110],[52,106],[53,106],[52,108],[52,101]],
 [[56,98],[52,108],[52,108],[53,104],[52,107],[52,101],[51,108],[52,107],
  [51,109],[52,108],[52,106],[52,109],[52,108],[52,99],[52,108],[52,107]]
];

// Alternative visual balance test: center the cranium over the shirt while
// seating its visible lower contour at the shoulder. Kept separate from the
// jaw-side anchors so the two choices can be compared on the same field.
export const CENTER_ANCHORS=[
 [[64,112],[64,107],[64,111],[64,112],[64,114],[64,113],[64,115],[64,116],
  [64,112],[64,113],[64,109],[64,114],[64,111],[64,110],[64,113],[64,106]],
 [[64,102],[64,114],[64,113],[64,110],[64,112],[64,106],[64,113],[64,112],
  [64,114],[64,113],[64,112],[64,114],[64,112],[64,104],[64,112],[64,111]]
];
