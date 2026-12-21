// mocha's own JSON reporter writes to a file only from 9.2 on; projects here pin older ones.
const { writeFileSync } = require('node:fs');

module.exports = function (runner, options) {
  const report = { passes: [], failures: [] };
  const row = (test) => ({ file: test.file || (test.parent && test.parent.file), fullTitle: test.fullTitle() });
  runner.on('pass', (test) => report.passes.push(row(test)));
  runner.on('fail', (test) => report.failures.push(row(test)));
  runner.on('end', () => writeFileSync(options.reporterOptions.output, JSON.stringify(report)));
};
