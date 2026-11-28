// Jest-only stub for react-markdown. The real package ships ESM that the
// jsdom environment used by Create React App's test setup cannot load, and
// the smoke test does not exercise markdown rendering.
function Markdown(props) {
  return <div>{props.children}</div>;
}

export default Markdown;
