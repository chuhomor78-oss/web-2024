export class ParseError extends Error {
  name = 'ParseError';
}

export function parseJson(text) {
  try {
    return JSON.parse(text);
  } catch (error) {
    if (error instanceof SyntaxError) throw new ParseError('Invalid JSON string', { cause: error });
    throw error;
  }
}
