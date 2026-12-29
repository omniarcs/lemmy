import { z } from "zod";

import { getZodSchemaFields } from "@mariozechner/lemmy";
export { getZodSchemaFields, type FieldMetadata } from "@mariozechner/lemmy";

/**
 * Get the type of a specific field from a schema
 */
export function getFieldType(
	schemas: Record<string, z.ZodTypeAny>,
	provider: string,
	field: string,
): string | undefined {
	const providerSchema = schemas[provider];
	if (providerSchema) {
		const providerFields = getZodSchemaFields(providerSchema);
		if (field in providerFields) {
			return providerFields[field]?.type;
		}
	}

	// Check base schema if not found in provider-specific schema
	const baseSchema = schemas["base"];
	if (baseSchema) {
		const baseFields = getZodSchemaFields(baseSchema);
		if (field in baseFields) {
			return baseFields[field]?.type;
		}
	}

	return undefined;
}

/**
 * Check if a field is required (not optional)
 */
export function isRequired(schemas: Record<string, z.ZodTypeAny>, provider: string, field: string): boolean {
	const providerSchema = schemas[provider];
	if (providerSchema) {
		const providerFields = getZodSchemaFields(providerSchema);
		if (field in providerFields) {
			return !providerFields[field]?.isOptional;
		}
	}

	// Check base schema if not found in provider-specific schema
	const baseSchema = schemas["base"];
	if (baseSchema) {
		const baseFields = getZodSchemaFields(baseSchema);
		if (field in baseFields) {
			return !baseFields[field]?.isOptional;
		}
	}

	return false;
}

/**
 * Get field documentation/description
 */
export function getFieldDoc(
	schemas: Record<string, z.ZodTypeAny>,
	provider: string,
	field: string,
): string | undefined {
	const providerSchema = schemas[provider];
	if (providerSchema) {
		const providerFields = getZodSchemaFields(providerSchema);
		if (field in providerFields) {
			return providerFields[field]?.description;
		}
	}

	// Check base schema if not found in provider-specific schema
	const baseSchema = schemas["base"];
	if (baseSchema) {
		const baseFields = getZodSchemaFields(baseSchema);
		if (field in baseFields) {
			return baseFields[field]?.description;
		}
	}

	return undefined;
}

/**
 * Get enum values for a field (if it's an enum type)
 */
export function getEnumValues(
	schemas: Record<string, z.ZodTypeAny>,
	provider: string,
	field: string,
): string[] | undefined {
	const providerSchema = schemas[provider];
	if (providerSchema) {
		const providerFields = getZodSchemaFields(providerSchema);
		if (field in providerFields) {
			return providerFields[field]?.enumValues;
		}
	}

	// Check base schema if not found in provider-specific schema
	const baseSchema = schemas["base"];
	if (baseSchema) {
		const baseFields = getZodSchemaFields(baseSchema);
		if (field in baseFields) {
			return baseFields[field]?.enumValues;
		}
	}

	return undefined;
}

/**
 * Get all fields for a provider (including base fields)
 */
export function getAllFields(schemas: Record<string, z.ZodTypeAny>, provider: string): string[] {
	const baseSchema = schemas["base"];
	const baseFields = baseSchema ? Object.keys(getZodSchemaFields(baseSchema)) : [];

	const providerSchema = schemas[provider];
	if (!providerSchema || provider === "base") {
		return baseFields;
	}

	const providerFields = Object.keys(getZodSchemaFields(providerSchema));
	return [...baseFields, ...providerFields];
}

/**
 * Check if a provider is valid (exists in schemas)
 */
export function isValidProvider(schemas: Record<string, z.ZodTypeAny>, provider: string): boolean {
	return provider in schemas && provider !== "base";
}

/**
 * Get all valid provider names
 */
export function getProviders(schemas: Record<string, z.ZodTypeAny>): string[] {
	return Object.keys(schemas).filter((key) => key !== "base");
}
