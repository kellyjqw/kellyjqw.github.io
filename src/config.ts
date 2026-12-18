// ✏️ 首页上关于你的内容都在这里改。[方括号] 里的是占位，换成你自己的。

export const SITE = {
  name: 'Kelly', // 浏览器标签和页脚上显示的名字
  github: 'https://github.com/kellyjqw',
  email: '',
  linkedin: 'https://www.linkedin.com/in/jiaqi-w/',
  resume: '', // 留空就不显示。简历 PDF 放到 public/resume.pdf，然后这里写 '/resume.pdf'
};

type Bi = { zh: string; en: string };

/** 名字下面：学历 */
export const EDUCATION: Bi = {
  zh: "UT Austin · 计算机 本科 '25 · 硕士 '26",
  en: "UT Austin · B.S. CS '25 · M.S. CS '26",
};

/** about 页里的学历（详细版） */
export const DEGREES: { degree: Bi; school: string; year: string }[] = [
  { degree: { zh: '计算机科学 硕士', en: 'M.S. in Computer Science' }, school: 'The University of Texas at Austin', year: '2026' },
  { degree: { zh: '计算机科学 本科', en: 'B.S. in Computer Science' }, school: 'The University of Texas at Austin', year: '2025' },
];

/** 学历和图标下面那句话 */
export const TAGLINE: Bi = {
  zh: '随手放点东西的个人主页。',
  en: 'my personal page where i put random stuff.',
};

/** currently */
export const CURRENTLY: { k: Bi; v: Bi }[] = [
  { k: { zh: '在做…', en: 'building…' }, v: { zh: '这个网站，还有一个拖拽组装小车的教学 demo', en: 'this site, and a drag-and-drop robot car teaching demo' } },
  { k: { zh: '在读…', en: 'reading…' }, v: { zh: '[一本书或一篇论文]', en: '[a book or a paper]' } },
  { k: { zh: '在学…', en: 'learning…' }, v: { zh: '[最近在学的东西]', en: '[something new]' } },
  { k: { zh: '在听…', en: 'listening to…' }, v: { zh: '[歌手 — 歌名]', en: '[artist — song]' } },
];

/** 做过的东西（不一定每个都要写文章） */
export const PROJECTS: { name: string; desc: Bi; href?: string }[] = [
  {
    name: 'robot car assembly',
    desc: { zh: '拖拽零件组装机器人小车的教学页面，伪 3D', en: 'a pseudo-3D, drag-and-drop page for learning how a robot car fits together' },
  },
  {
    name: 'this website',
    desc: { zh: '中英双语的个人小站，Astro 搭的', en: 'the little bilingual corner you’re looking at, built with Astro' },
    href: 'https://github.com/kellyjqw/kellyjqw.github.io',
  },
];
