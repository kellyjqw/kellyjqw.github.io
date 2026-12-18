// 用法: npm run new -- <slug> [zh|en|both]
// 例子: npm run new -- my-first-post zh
import { writeFileSync, existsSync, mkdirSync } from 'node:fs';

const [slug, which = 'zh'] = process.argv.slice(2);
if (!slug || !['zh', 'en', 'both'].includes(which)) {
  console.log('用法 / usage: npm run new -- <slug> [zh|en|both]');
  process.exit(1);
}
const date = new Date().toISOString().slice(0, 10);

for (const lang of which === 'both' ? ['zh', 'en'] : [which]) {
  const dir = `src/content/posts/${lang}`;
  const file = `${dir}/${slug}.md`;
  if (existsSync(file)) {
    console.log(`已存在 / exists: ${file}`);
    continue;
  }
  mkdirSync(dir, { recursive: true });
  writeFileSync(file, `---\ntitle: \ndescription: \ndate: ${date}\ntags: []\ndraft: true\n---\n\n`);
  console.log(`created ${file}`);
}
