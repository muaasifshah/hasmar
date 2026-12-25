import data from "./data.json";

// The page components declare their own prop types, so content is left loosely
// typed here, the same as when it arrived over HTTP.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const content: Record<keyof typeof data, any> = data;

export default content;
