// Run "node _source/build.mjs" after editing the page templates or local assets.
// Both published HTML files are self-contained for first-time visitors.
import { readFileSync, writeFileSync } from 'node:fs'
import { extname } from 'node:path'
const asset = name => new URL('../' + name, import.meta.url)
const read = name => readFileSync(asset(name), 'utf8')
const types = {'.woff2':'font/woff2','.png':'image/png','.webp':'image/webp','.avif':'image/avif','.svg':'image/svg+xml'}
function embed(name) {
  const mime = types[extname(name)]
  if (!mime) throw new Error('Unsupported media: ' + name)
  return 'data:' + mime + ';base64,' + readFileSync(asset(name)).toString('base64')
}
const secure = `<script>
if (location.protocol === 'http:' && ['hoonamawad.com', 'www.hoonamawad.com'].includes(location.hostname)) {
  location.replace('https://hoonamawad.com' + location.pathname + location.search + location.hash)
}
</script>`
const css = read('style.css').replace(/url\(([^)]+[.]woff2)\)/g, (_,path) => 'url(' + embed(path) + ')')
const app = read('app.js')
const icons = JSON.parse('{' + Array.from(app.matchAll(/^ (\w+):'([^']*)',?$/gm), ([,key,v]) => JSON.stringify(key) + ':' + JSON.stringify(v)).join(',') + '}')
function icon(name) {
  if (!icons[name]) throw new Error('Missing icon: ' + name)
  return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">' + icons[name] + '</svg>'
}
function script(path) {
  return '<script>\n' + read(path).replace(/<\/script/gi,'<\\/script') + '\n</script>'
}
for (const page of ['index.html','resume.html']) {
  const scripts = page==='index.html' ? ['projects.js','app.js','knot.js'] : ['app.js']
  const html = read('_source/'+page)
    .replace('<head>', '<head>\n<!-- Edit _source/' + page + ' then run node _source/build.mjs -->')
    .replace('<meta charset="utf-8">','<meta charset="utf-8">\n'+secure+'\n')
    .replace(/<link rel="icon"[^>]+>/, '<link rel="icon" href="' + embed('mark.svg') + '">')
    .replace(/<link rel="preload"[^>]+>/g,'')
    .replace(/<link rel="stylesheet"[^>]+>/, () => '<style>\n' + css + '\n</style>')
    .replace(/<script [^>]*src="[^"]+"><\/script>/g, '')
    .replace(/<span data-icon="(\w+)"><\/span>/g, (_,name) => '<span data-icon="'+name+'">'+icon(name)+'</span>')
    .replace(/<img (.*?)src="([^"]+)"/g, (_,attrs,path) => '<img '+attrs+'src="'+embed(path)+'"')
    .replace('</body>', () => scripts.map(script).join('\n')+'\n</body>')
  if (/<script [^>]*src=|<img [^>]*src="(?!data:)|<link rel="stylesheet"/.test(html.split("<dialog")[0].split("<footer")[0])) throw new Error('Expected inlined assets')
  writeFileSync(asset(page),html)
}
