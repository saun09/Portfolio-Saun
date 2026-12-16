// Astro integration: after `astro build`, list every TODO left in content/data.
// TODO markers render in `npm run dev` but are hidden in production, so this
// report is how you find the gaps before deploying.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.(md|mdx|ts|astro)$/.test(name)) out.push(p);
  }
  return out;
}

export default function todoReport() {
  return {
    name: 'todo-report',
    hooks: {
      'astro:build:done': ({ logger }) => {
        const root = process.cwd();
        const files = [...walk(join(root, 'src/content')), ...walk(join(root, 'src/data'))];
        const hits = [];
        for (const f of files) {
          readFileSync(f, 'utf8').split(/\r?\n/).forEach((line, i) => {
            if (/\bTODO\b/.test(line) && !/TODO markers|"TODO"|'TODO'/.test(line)) {
              hits.push(`${relative(root, f).split(sep).join('/')}:${i + 1}  ${line.trim().slice(0, 110)}`);
            }
          });
        }
        if (hits.length === 0) logger.info('No content TODOs left.');
        else logger.warn(`${hits.length} content TODO(s) to fill in before launch:\n  ` + hits.join('\n  '));
      },
    },
  };
}
