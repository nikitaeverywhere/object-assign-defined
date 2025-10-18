/**
 * Works like Object.assign, but skips properties whose value is `undefined` in the source objects.
 * Mutates and returns the target object/array.
 *
 * Example:
 *   objectAssignDefined({ a: 1 }, { a: undefined, b: 2 }) // => { a: 1, b: 2 }
 */
declare function objectAssignDefined<T extends object, U>(
  target: T,
  source: U
): T & U;

declare function objectAssignDefined<T extends object, U, V>(
  target: T,
  source1: U,
  source2: V
): T & U & V;

declare function objectAssignDefined<T extends object, U, V, W>(
  target: T,
  source1: U,
  source2: V,
  source3: W
): T & U & V & W;

declare function objectAssignDefined<T extends object, U, V, W, X>(
  target: T,
  source1: U,
  source2: V,
  source3: W,
  source4: X
): T & U & V & W & X;

/** Fallback variadic signature for more than 4 sources. */
declare function objectAssignDefined<T extends object>(
  target: T,
  ...sources: any[]
): any;

export = objectAssignDefined;
