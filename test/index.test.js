import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { auditSlaStatusDocs, formatReport, parseArgs } from '../src/index.js';

const good = readFileSync(new URL('../examples/good.md', import.meta.url), 'utf8');
const bad = readFileSync(new URL('../examples/bad.md', import.meta.url), 'utf8');

test('good SLA status docs score highly', () => {
  const report = auditSlaStatusDocs(good, { minScore: 90 });
  assert.equal(report.passed, true);
  assert.ok(report.score >= 95);
});

test('bad docs fail with recommendations', () => {
  const report = auditSlaStatusDocs(bad, { minScore: 80 });
  assert.equal(report.passed, false);
  assert.ok(report.score < 30);
  assert.ok(report.recommendations.some(r => r.includes('uptime')));
});

test('warnings catch SLA rough edges', () => {
  const report = auditSlaStatusDocs('SLA uptime credit refund maintenance excluded', { minScore: 1 });
  assert.ok(report.warnings.length >= 3);
});

test('formats readable report', () => {
  assert.match(formatReport(auditSlaStatusDocs(bad)), /api-sla-status-doctor score/);
});

test('parses args', () => {
  assert.deepEqual(parseArgs(['docs.md', '--min-score', '90', '--json']), { file: 'docs.md', minScore: 90, json: true, help: false, expectFail: false });
});
