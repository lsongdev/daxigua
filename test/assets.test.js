import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  });
}

test('every custom component type in Creator assets still has an RF registration', () => {
  const sources = walk('src').filter(path => path.endsWith('.js')).map(path => readFileSync(path, 'utf8')).join('\n');
  const registrations = new Set([...sources.matchAll(/cc\._RF\.push\([^,]+,\s*"([^"]+)"/g)].map(match => match[1]));
  const customTypes = new Set();
  for (const path of walk('res').filter(path => path.endsWith('.json'))) {
    const visit = value => {
      if (!value || typeof value !== 'object') return;
      if (typeof value.__type__ === 'string' && !value.__type__.startsWith('cc.') && value.__type__ !== 'TypedArray') {
        customTypes.add(value.__type__);
        assert.ok(registrations.has(value.__type__), `Missing component registration ${value.__type__} in ${path}`);
      }
      Object.values(value).forEach(visit);
    };
    visit(JSON.parse(readFileSync(path, 'utf8')));
  }
  assert.ok(customTypes.size > 0, 'No custom asset types were inspected');
});

test('registry entry modules and explicit dependencies still exist', () => {
  const source = readFileSync('src/legacy/project.js', 'utf8');
  const names = new Set([...source.matchAll(/^  (["\w.$]+): \[(?:function \([^\n]*\)|register\w+)(?: \{|,)/gm)].map(match => match[1].replace(/"/g, '')));
  assert.ok(names.size > 0);
  const tail = source.slice(source.lastIndexOf('}, {}, ['));
  for (const match of tail.matchAll(/^\s+"([^"]+)",?$/gm)) {
    assert.ok(names.has(match[1]), `Missing entry module ${match[1]}`);
  }
  // Browserify-style dependency aliases use quoted keys and values.
  const mappings = [...source.matchAll(/^  \}, \{\n([\s\S]*?)^  \}\],?$/gm)];
  for (const mapping of mappings) {
    for (const match of mapping[1].matchAll(/^\s+"[^"]+": "([^"]+)",?$/gm)) {
      assert.ok(names.has(match[1]), `Missing dependency ${match[1]}`);
    }
  }
});
