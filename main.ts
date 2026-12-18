// SPDX-License-Identifier: MIT
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const name = readdirSync('/input').find((f) => f.endsWith('.in'));
const text = readFileSync('/input/' + name, 'utf8');
const out = text
  .replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]')
  .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]')
  .replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, '[CARD]');
mkdirSync('/output', { recursive: true });
writeFileSync('/output/' + name.replace(/\.in$/, '.out'), out);
