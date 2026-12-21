// node:test's built-in reports leave out the file a passing test is in.
import { resolve } from 'node:path';

export default async function* (source) {
  const open = new Map();
  for await (const { type, data } of source) {
    if (!['test:start', 'test:pass', 'test:fail'].includes(type)) continue;
    const names = open.get(data.file) ?? [];
    open.set(data.file, names);
    names.length = data.nesting;
    names.push(data.name);
    if (type === 'test:start' || data.details?.type === 'suite') continue;
    if (data.skip !== undefined || data.todo !== undefined) continue;
    const title = resolve(data.name) === data.file ? '' : names.join(' ');
    yield JSON.stringify({ file: data.file, title, passed: type === 'test:pass', name: data.name }) + '\n';
  }
}
