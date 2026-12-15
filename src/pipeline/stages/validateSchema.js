async function validateSchema(context) { if (!context.payload || typeof context.payload !== "object") throw new Error("Invalid payload"); context.document = context.document || null; }
module.exports = { validateSchema };
