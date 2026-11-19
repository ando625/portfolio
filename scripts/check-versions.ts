// D-6 依存ツールのズレ: .nvmrc・Dockerfile・実際の Node・package.json の engines が合っているか
import { readFileSync } from 'node:fs';

const fail = (msg: string): never => {
  console.error(`✗ ${msg}`);
  process.exit(1);
};

const nvmrc = readFileSync('.nvmrc', 'utf8').trim();
const from = readFileSync('Dockerfile', 'utf8').match(/^FROM node:(\d+\.\d+\.\d+)-/m)?.[1];
const running = process.version.replace(/^v/, '');
const engines: string = JSON.parse(readFileSync('package.json', 'utf8')).engines?.node ?? '';

if (!/^\d+\.\d+\.\d+$/.test(nvmrc)) fail(`.nvmrc はパッチ版まで書く（今: ${nvmrc}）`);
if (!from) fail('Dockerfile の FROM node:〇〇 の版が読めない');
if (from !== nvmrc) fail(`.nvmrc は ${nvmrc}、Dockerfile は ${from} です。そろえてください`);
if (running !== nvmrc)
  fail(`動いている Node は ${running}、.nvmrc は ${nvmrc} です（コンテナを作り直してください: docker compose build）`);

const m = engines.match(/^>=(\d+) <(\d+)$/);
if (!m) fail(`package.json の engines.node は ">=N <M" の形にする（今: ${engines}）`);
const major = Number(nvmrc.split('.')[0]);
if (major < Number(m![1]) || major >= Number(m![2])) fail(`engines（${engines}）に Node ${nvmrc} が入っていない`);

console.log(`✓ Node の版がそろっている（${nvmrc}）`);
