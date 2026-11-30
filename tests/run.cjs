const path = require('node:path');
const {spawnSync} = require('node:child_process');

const repo = path.resolve(__dirname, '..');
const suites = [
 'course-integrity.cjs',
 'engine-regression.cjs',
 'workshop-regression.cjs',
 'learning-regression.cjs',
 'studio-review-regression.cjs'
];

for (const suite of suites) {
 console.log('\nRunning ' + suite);
 const result = spawnSync(process.execPath, [path.join(__dirname, suite)], {cwd:repo, stdio:'inherit'});
 if (result.error) {
  console.error('Could not run ' + suite + ': ' + result.error.message);
  process.exit(1);
 }
 if (result.status !== 0) {
  console.error(suite + ' failed' + (result.signal ? ' (' + result.signal + ')' : '') + '.');
  process.exit(Number.isInteger(result.status) && result.status > 0 ? result.status : 1);
 }
}

console.log('\nAll four regression suites and the course integrity check passed.');
