#!/usr/bin/env node
import { runStartupUpdateCheck } from './update.js';

await runStartupUpdateCheck();
await import('./index.js');
