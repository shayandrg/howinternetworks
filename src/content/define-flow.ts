import type { Flow } from "./schema";

/** Types a lesson without running the schema, so that the validator stays out of the browser. Tests run it. */
export const defineFlow = (flow: Flow): Flow => flow;
