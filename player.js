const r = require("raylib");

const getClickedPosition = function () {
  if (r.IsGestureDetected(r.GESTURE_TAP)) {
    return r.GetMousePosition();
  }

  return;
};

module.exports = {
  getClickedPosition,
};
