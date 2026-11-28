// Jest-only stub for mermaid. The real package ships ESM that the jsdom
// environment used by Create React App's test setup cannot load, and the
// smoke test does not exercise diagram rendering.
const mermaid = {
  initialize() {},
  render() {
    return Promise.resolve({ svg: '' });
  },
};

export default mermaid;
