const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const output = path.join(root, '.tauri-dist');
if (path.dirname(output) !== root || path.basename(output) !== '.tauri-dist') {
    throw new Error('Asset output must be the project .tauri-dist directory');
}

for (const name of fs.readdirSync(path.join(root, 'data'))) {
    if (name.endsWith('.json')) {
        JSON.parse(fs.readFileSync(path.join(root, 'data', name), 'utf8'));
    }
}

fs.rmSync(output, {recursive: true, force: true});
fs.mkdirSync(output);
for (const name of ['index.html', 'audio', 'data', 'fonts', 'icon', 'img', 'js']) {
    fs.cpSync(path.join(root, name), path.join(output, name), {recursive: true});
}
if (fs.existsSync(path.join(root, 'readme.txt'))) {
    fs.copyFileSync(path.join(root, 'readme.txt'), path.join(output, 'readme.txt'));
}

const png = fs.readFileSync(path.join(root, 'icon', 'icon.png'));
const width = png.readUInt32BE(16);
const height = png.readUInt32BE(20);
if (width < 1 || height < 1 || width > 256 || height > 256 || png[25] !== 6) {
    throw new Error('Game icon must be a 1–256 pixel RGBA PNG');
}
const header = Buffer.alloc(22);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(1, 4);
header[6] = width === 256 ? 0 : width;
header[7] = height === 256 ? 0 : height;
header.writeUInt16LE(1, 10);
header.writeUInt16LE(32, 12);
header.writeUInt32LE(png.length, 14);
header.writeUInt32LE(22, 18);
const icons = path.join(root, 'src-tauri', 'icons');
fs.mkdirSync(icons, {recursive: true});
fs.writeFileSync(path.join(icons, 'icon.ico'), Buffer.concat([header, png]));
console.log('Validated and staged game assets for Tauri.');
