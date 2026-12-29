import { type AppOptions, createServer, type Server } from '@vyoh/server';
import { en } from 'zod/locales';
import * as z from 'zod/mini';
import pkg from '../../package.json' with { type: 'json' };

// zod/mini has no texts of its own: without these, a refused request only
// hears "Invalid input".
z.config(en());

export function buildApp(options: AppOptions = {}): Server {
  return createServer({
    name: pkg.name,
    toJsonSchema: (schema) => z.toJSONSchema(schema, { io: 'input' }),
    ...options,
  });
}
