function parseMarkdown(source) {
  const headings = [];
  const links = [];
  const anchors = new Set();
  let fence;

  for (const [index, line] of source.split('\n').entries()) {
    const marker = line.match(/^(?:> ?)* {0,3}(`{3,}|~{3,})(.*)$/);
    if (fence) {
      if (marker && marker[1][0] === fence[0] && marker[1].length >= fence.length && !marker[2].trim()) {
        fence = undefined;
      }
      continue;
    }
    if (marker) {
      fence = marker[1];
      continue;
    }

    const heading = line.match(/^(#{1,6})[ \t]+(.+?)\s*$/);
    if (heading) {
      const level = heading[1].length;
      const title = heading[2].replace(/\s+#+$/, '');
      const slug = title.toLowerCase().replace(/[^\p{L}\p{M}\p{N}_ -]/gu, '').replace(/ /g, '-');
      let anchor = slug;
      for (let suffix = 1; anchors.has(anchor); suffix += 1) {
        anchor = `${slug}-${suffix}`;
      }
      anchors.add(anchor);
      headings.push({ level, title, anchor });
    }

    const prose = line.replace(/(`+).*?\1/g, '');
    for (const [, target] of prose.matchAll(/\]\(([^\s)]+)\)/g)) {
      if (!/^[\w+.-]+:|^\/\//.test(target)) {
        links.push({ target, line: index + 1 });
      }
    }
  }

  return { headings, links, anchors };
}

function withContents(source, headings) {
  const sections = headings.filter(({ level }) => level >= 2);
  const links = sections.map(({ level, title, anchor }) => `${'  '.repeat(level - 2)}- [${title}](#${anchor})`);
  const contents = links.length ? ['**Содержание**', '', ...links, ''] : [];
  return [
    '<!-- START contents -->',
    '[К оглавлению курса](README.md)',
    '',
    ...contents,
    '<!-- END contents -->',
    '',
    source.trimEnd(),
    '',
  ].join('\n');
}

function withoutContents(source) {
  return source.replace(/^<!-- START (?:doctoc generated TOC|contents)[\s\S]*?^<!-- END (?:doctoc generated TOC|contents).*-->\s*/m, '');
}

module.exports = { parseMarkdown, withContents, withoutContents };
