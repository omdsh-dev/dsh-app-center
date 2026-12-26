/**
 * Runtime JSON-Schema-to-Zod v4 converter for per-APP exposed capabilities (`provides.actions`).
 *
 * Supports: object, string, number, integer, boolean, null, array, enum, const,
 * nullable, optional/required, additionalProperties, minLength/maxLength, pattern,
 * minimum/maximum, minItems/maxItems, anyOf/oneOf, description, and default.
 */
import { z } from 'zod'

export interface JsonSchemaToZodOptions {
  /** Reject undeclared keys on object schemas unless `additionalProperties` explicitly allows them. */
  strict?: boolean
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function toLiteralSchema(val: unknown): z.ZodType {
  if (
    typeof val === 'string' ||
    typeof val === 'number' ||
    typeof val === 'boolean' ||
    val === null
  ) {
    return z.literal(val)
  }
  return z.unknown()
}

function buildUnion(members: z.ZodType[]): z.ZodType {
  if (members.length === 0) return z.unknown()
  if (members.length === 1) return members[0]!
  return z.union(members as [z.ZodType, z.ZodType, ...z.ZodType[]])
}

/**
 * Convert a JSON Schema fragment into a live Zod v4 schema for runtime validation
 * and Typert codec projection.
 */
export function jsonSchemaToZod(
  schema: unknown,
  options: JsonSchemaToZodOptions = {},
): z.ZodType {
  if (!isPlainObject(schema)) {
    return z.unknown()
  }

  let result: z.ZodType

  if ('const' in schema) {
    result = toLiteralSchema(schema.const)
  } else if (Array.isArray(schema.enum) && schema.enum.length > 0) {
    const vals = schema.enum
    if (vals.every((v): v is string => typeof v === 'string')) {
      result = z.enum(vals as [string, ...string[]])
    } else {
      result = buildUnion(vals.map(toLiteralSchema))
    }
  } else if (Array.isArray(schema.anyOf) && schema.anyOf.length > 0) {
    result = buildUnion(schema.anyOf.map((sub) => jsonSchemaToZod(sub, options)))
  } else if (Array.isArray(schema.oneOf) && schema.oneOf.length > 0) {
    result = buildUnion(schema.oneOf.map((sub) => jsonSchemaToZod(sub, options)))
  } else {
    const rawType = schema.type
    let nullableFromType = false
    let effectiveType: string | undefined

    if (Array.isArray(rawType)) {
      const types = rawType.filter((t): t is string => typeof t === 'string')
      nullableFromType = types.includes('null')
      const nonNull = types.filter((t) => t !== 'null')
      if (nonNull.length === 1) {
        effectiveType = nonNull[0]
      } else if (nonNull.length > 1) {
        result = buildUnion(
          nonNull.map((t) => jsonSchemaToZod({ ...schema, type: t }, options)),
        )
        if (nullableFromType || schema.nullable === true) {
          result = result.nullable()
        }
        return applyCommonModifiers(result, schema)
      } else if (nullableFromType) {
        effectiveType = 'null'
      }
    } else if (typeof rawType === 'string') {
      effectiveType = rawType
    } else if (isPlainObject(schema.properties)) {
      effectiveType = 'object'
    } else if ('items' in schema) {
      effectiveType = 'array'
    }

    switch (effectiveType) {
      case 'string': {
        let s = z.string()
        if (typeof schema.minLength === 'number' && Number.isFinite(schema.minLength)) {
          s = s.min(Math.max(0, Math.floor(schema.minLength)))
        }
        if (typeof schema.maxLength === 'number' && Number.isFinite(schema.maxLength)) {
          s = s.max(Math.max(0, Math.floor(schema.maxLength)))
        }
        if (typeof schema.pattern === 'string' && schema.pattern.length > 0) {
          try {
            s = s.regex(new RegExp(schema.pattern))
          } catch {
            // ignore invalid user-provided regex
          }
        }
        result = s
        break
      }

      case 'number':
      case 'integer': {
        let n = z.number()
        if (effectiveType === 'integer') {
          n = n.int()
        }
        if (typeof schema.minimum === 'number' && Number.isFinite(schema.minimum)) {
          n = n.min(schema.minimum)
        }
        if (typeof schema.maximum === 'number' && Number.isFinite(schema.maximum)) {
          n = n.max(schema.maximum)
        }
        if (
          typeof schema.exclusiveMinimum === 'number' &&
          Number.isFinite(schema.exclusiveMinimum)
        ) {
          n = n.gt(schema.exclusiveMinimum)
        }
        if (
          typeof schema.exclusiveMaximum === 'number' &&
          Number.isFinite(schema.exclusiveMaximum)
        ) {
          n = n.lt(schema.exclusiveMaximum)
        }
        result = n
        break
      }

      case 'boolean': {
        result = z.boolean()
        break
      }

      case 'null': {
        result = z.null()
        break
      }

      case 'array': {
        const itemSchema =
          schema.items !== undefined ? jsonSchemaToZod(schema.items, options) : z.unknown()
        let arr = z.array(itemSchema)
        if (typeof schema.minItems === 'number' && Number.isFinite(schema.minItems)) {
          arr = arr.min(Math.max(0, Math.floor(schema.minItems)))
        }
        if (typeof schema.maxItems === 'number' && Number.isFinite(schema.maxItems)) {
          arr = arr.max(Math.max(0, Math.floor(schema.maxItems)))
        }
        result = arr
        break
      }

      case 'object': {
        const props = isPlainObject(schema.properties) ? schema.properties : {}
        const requiredSet = new Set(
          Array.isArray(schema.required)
            ? schema.required.filter((k): k is string => typeof k === 'string')
            : [],
        )
        const shape: Record<string, z.ZodType> = {}
        for (const [key, propSchema] of Object.entries(props)) {
          const converted = jsonSchemaToZod(propSchema, options)
          shape[key] = requiredSet.has(key) ? converted : converted.optional()
        }

        const addProps = schema.additionalProperties
        if (addProps === false || (options.strict === true && addProps === undefined)) {
          result = z.strictObject(shape)
        } else if (isPlainObject(addProps)) {
          result = z.object(shape).catchall(jsonSchemaToZod(addProps, options))
        } else if (addProps === true) {
          result = z.looseObject(shape)
        } else {
          result = Object.keys(shape).length === 0 ? z.record(z.string(), z.unknown()) : z.looseObject(shape)
        }
        break
      }

      default: {
        result = z.unknown()
        break
      }
    }

    if (nullableFromType && effectiveType !== 'null') {
      result = result.nullable()
    }
  }

  if (schema.nullable === true) {
    result = result.nullable()
  }

  return applyCommonModifiers(result, schema)
}

function applyCommonModifiers(base: z.ZodType, schema: Record<string, unknown>): z.ZodType {
  let out = base
  if ('default' in schema && schema.default !== undefined) {
    out = out.default(schema.default)
  }
  if (typeof schema.description === 'string' && schema.description.trim()) {
    out = out.describe(schema.description.trim())
  }
  return out
}

/**
 * Normalize a JSON Schema object into a clean, JSON-serializable plain object
 * suitable for Typert `jsonSchema` metadata and cross-process discovery.
 */
export function sanitizeJsonSchema(schema: unknown): Record<string, unknown> {
  if (!isPlainObject(schema)) {
    return { type: 'object', properties: {}, additionalProperties: true }
  }
  try {
    const cloned = JSON.parse(JSON.stringify(schema)) as unknown
    return isPlainObject(cloned)
      ? cloned
      : { type: 'object', properties: {}, additionalProperties: true }
  } catch {
    return { type: 'object', properties: {}, additionalProperties: true }
  }
}
