import { z } from "zod";
import type { ToolDefinition } from "../types.js";

/**
 * Convert a Zod schema to JSON Schema
 * @param schema Zod schema to convert
 * @returns JSON Schema object
 */
export function convertZodSchema(schema: z.ZodType, name?: string): Record<string, unknown> {
	const generated = z.toJSONSchema(schema, {
		target: "draft-07",
		io: "input",
		unrepresentable: "any",
		override: ({ zodSchema, jsonSchema }) => {
			// Draft-7 tools forbid undeclared arguments, including on nested objects.
			if (
				zodSchema instanceof z.ZodObject &&
				jsonSchema.type === "object" &&
				jsonSchema.additionalProperties === undefined
			) {
				jsonSchema.additionalProperties = false;
			}
		},
	});
	if (!name) return generated;
	// Stored contexts identify tools by their named Draft-7 definition.
	const { $schema, definitions, ...definition } = generated;
	const pointer = name.replaceAll("~", "~0").replaceAll("/", "~1");
	const nested = typeof definitions === "object" && definitions !== null ? definitions : {};
	return { $ref: `#/definitions/${pointer}`, definitions: { ...nested, [name]: definition }, $schema };
}

/**
 * Convert a tool definition to OpenAI function format
 * @param tool Tool definition with Zod schema
 * @returns OpenAI function definition
 */
export function zodToOpenAI(tool: ToolDefinition<any, any>): {
	type: "function";
	function: {
		name: string;
		description: string;
		parameters: Record<string, unknown>;
	};
} {
	const jsonSchema = convertZodSchema(tool.schema);

	return {
		type: "function",
		function: {
			name: tool.name,
			description: tool.description,
			parameters: jsonSchema,
		},
	};
}

/**
 * Convert a tool definition to Anthropic tool format
 * @param tool Tool definition with Zod schema
 * @returns Anthropic tool definition
 */
export function zodToAnthropic(tool: ToolDefinition<any, any>): {
	name: string;
	description: string;
	input_schema: { type: "object"; [key: string]: unknown };
} {
	const jsonSchema = convertZodSchema(tool.schema);

	// Ensure the schema has the required 'type' field
	const inputSchema = {
		type: "object" as const,
		...jsonSchema,
	};

	return {
		name: tool.name,
		description: tool.description,
		input_schema: inputSchema,
	};
}

/**
 * Convert a tool definition to Google/Gemini function format
 * @param tool Tool definition with Zod schema
 * @returns Google function declaration
 */
export function zodToGoogle(tool: ToolDefinition<any, any>): {
	name: string;
	description: string;
	parameters: Record<string, unknown>;
} {
	const jsonSchema = convertZodSchema(tool.schema);

	return {
		name: tool.name,
		description: tool.description,
		parameters: jsonSchema,
	};
}

/**
 * Convert a tool definition to MCP tool format
 * @param tool Tool definition with Zod schema
 * @returns MCP tool definition
 */
export function zodToMCP(tool: ToolDefinition<any, any>): {
	name: string;
	description: string;
	inputSchema: Record<string, unknown>;
} {
	const jsonSchema = convertZodSchema(tool.schema);

	return {
		name: tool.name,
		description: tool.description,
		inputSchema: jsonSchema,
	};
}
