// Jest-only stub for react-ascii-text. The real package ships untranspiled
// ESM and pulls figlet's Node build, which cannot load under the jsdom
// environment used by Create React App's test setup.
function useAsciiText() {
  return { current: null };
}

export const colossal = {};
export const cyberlarge = {};
export const stickLetters = {};
export const mini = {};

export default useAsciiText;
export { useAsciiText };
