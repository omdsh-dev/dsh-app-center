/**
 * Runtime JSON-Schema-to-Zod v4 converter for per-APP exposed capabilities (`provides.actions`).
 *
 * Supports: object, string, number, integer, boolean, null, array, enum, const,
 * nullable, optional/required, additionalProperties, minLength/maxLength, pattern,
 * minimum/maximum, minItems/maxItems, anyOf/oneOf, description, and default.
 */
import { z } from 'zod';
export interface JsonSchemaToZodOptions {
    /** Reject undeclared keys on object schemas unless `additionalProperties` explicitly allows them. */
    strict?: boolean;
}
/**
 * Convert a JSON Schema fragment into a live Zod v4 schema for runtime validation
 * and Typert codec projection.
 */
export declare function jsonSchemaToZod(schema: unknown, options?: JsonSchemaToZodOptions): z.ZodType;
/**
 * Normalize a JSON Schema object into a clean, JSON-serializable plain object
 * suitable for Typert `jsonSchema` metadata and cross-process discovery.
 */
export declare function sanitizeJsonSchema(schema: unknown): Record<string, unknown>;
