const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const repo = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(repo, 'index.html'), 'utf8');

// Catch a syntax error that would disable the whole lesson, and missing assets
// that are easy to overlook when publishing a static site.
const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)];
assert.ok(scripts.length, 'index.html has no scripts');
let inlineCount = 0;
function checkLocalAsset(reference) {
 if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(reference)) return;
 const file = reference.split(/[?#]/, 1)[0];
 assert.ok(file && fs.existsSync(path.resolve(repo, file)), 'Missing local asset: ' + reference);
}
for (const [index, [,attributes, body]] of scripts.entries()) {
 const source = attributes.match(/\bsrc\s*=\s*["']([^"']+)["']/i);
 if (source) checkLocalAsset(source[1]);
 else if (body.trim()) {
  new vm.Script(body, {filename:'index.html:inline-script-' + (index + 1)});
  inlineCount++;
 }
}
for (const [,attributes] of html.matchAll(/<link\b([^>]+)>/gi)) {
 if (!/\brel\s*=\s*["']stylesheet["']/i.test(attributes)) continue;
 const href = attributes.match(/\bhref\s*=\s*["']([^"']+)["']/i);
 if (href) checkLocalAsset(href[1]);
}

// Ignore template strings and comments: these IDs belong to generated content,
// not to the lesson's static document.
const document = html.replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, '')
 .replace(/<style\b[^>]*>[\s\S]*?<\/style\s*>/gi, '')
 .replace(/<!--[\s\S]*?-->/g, '');
const ids = [...document.matchAll(/\sid\s*=\s*["']([^"']+)["']/gi)].map(match => match[1]);
assert.equal(new Set(ids).size, ids.length, 'Duplicate IDs in the lesson document');
const idSet = new Set(ids);
for (const [,target] of document.matchAll(/<label\b[^>]*\bfor\s*=\s*["']([^"']+)["']/gi)) {
 assert.ok(idSet.has(target), 'Label points to a missing control: ' + target);
}
for (const [,references] of document.matchAll(/\baria-(?:labelledby|describedby|controls)\s*=\s*["']([^"']+)["']/gi)) {
 for (const target of references.trim().split(/\s+/)) assert.ok(idSet.has(target), 'ARIA reference points to a missing element: ' + target);
}
console.log('Course integrity PASS: ' + inlineCount + ' inline scripts compile; local assets, unique IDs, labels and ARIA references are valid.');
