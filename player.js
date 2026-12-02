const r = require("raylib");

const getClickedPosition = () => {
  if (r.IsGestureDetected(r.GESTURE_TAP)) {
    return r.GetMousePosition();
  }

  return;
};

module.exports = {
  getClickedPosition,
};
