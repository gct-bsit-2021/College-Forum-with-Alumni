/**
 * Utility function to serialize MongoDB objects for client components
 * Handles ObjectIds, Dates, and nested objects properly
 */
export function serializeForClient<T = unknown>(obj: T): T {
  if (obj === null || obj === undefined) {
    return obj;
  }
  
  if (obj instanceof Date) {
    return obj.toISOString() as T;
  }
  
  if (typeof obj === 'object' && obj.constructor === Object) {
    const serialized: Record<string, unknown> = {};
    for (const key in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, key)) {
        serialized[key] = serializeForClient((obj as Record<string, unknown>)[key]);
      }
    }
    return serialized as T;
  }
  
  if (Array.isArray(obj)) {
    return obj.map(item => serializeForClient(item)) as T;
  }
  
  // Convert ObjectId and other MongoDB types to string
  if (obj && typeof obj === 'object' && obj.toString && typeof obj.toString === 'function') {
    return String(obj) as T;
  }
  
  return obj;
}

/**
 * Deep cleans MongoDB documents to remove non-serializable fields
 */
export function cleanMongoDocument<T = unknown>(doc: T): T {
  return JSON.parse(JSON.stringify(doc));
}

/**
 * Combines cleaning and serialization for MongoDB documents
 */
export function serializeMongoDocument<T = unknown>(doc: T): T {
  return serializeForClient(cleanMongoDocument(doc));
}
