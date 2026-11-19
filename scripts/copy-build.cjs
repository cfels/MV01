const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const name = require(path.join(root, 'package.json')).name;
const target = process.env.CARGO_TARGET_DIR
    ? path.resolve(root, process.env.CARGO_TARGET_DIR)
    : path.join(root, 'src-tauri', 'target');
const source = path.join(target, 'release', name + '.exe');
const destination = path.join(root, 'rouka_idk.exe');
fs.copyFileSync(source, destination);
console.log('Built ' + destination);
