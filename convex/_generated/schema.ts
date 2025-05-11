// This is a temporary mock file to satisfy TypeScript requirements
// These exports match what Convex would normally generate

export const defineSchema = (schema: any) => schema;
export const defineTable = (table: any) => ({
  index: (name: string, fields: string[]) => ({
    index: (name2: string, fields2: string[]) => ({
      // Additional chaining support
    }),
  }),
});
