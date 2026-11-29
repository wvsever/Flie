import { describe, expect, it } from 'vitest';
import openApi from '../../../contracts/openapi.yaml?raw';
import { ROUTE_PATHS } from '../../src/worker/routes';

/** Top-level path keys under `paths:` in the OpenAPI document (server URL is /api/v1). */
function documentedPaths(yaml: string): string[] {
  const section = yaml.split(/^paths:\s*$/m)[1]?.split(/^\S/m)[0] ?? '';
  return [...section.matchAll(/^ {2}(\/\S*):\s*$/gm)].map((match) => `/api/v1${match[1] ?? ''}`);
}

describe('OpenAPI contract', () => {
  it('documents exactly the routes the Worker serves', () => {
    // The OpenAPI server URL is /api/v1, and path parameters use {name}.
    expect(documentedPaths(openApi).sort()).toEqual([...ROUTE_PATHS].sort());
  });
});
