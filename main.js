const sketch = require("./sketch");

const loop = (w) => {
  while (sketch.running()) {
    sketch.update(w);
    sketch.draw(w);
  }
};

const main = () => {
  const w = sketch.setup();
  loop(w);
  sketch.teardown();
};

main();
