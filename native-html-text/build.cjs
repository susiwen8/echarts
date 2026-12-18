/*
* Licensed to the Apache Software Foundation (ASF) under one
* or more contributor license agreements.  See the NOTICE file
* distributed with this work for additional information
* regarding copyright ownership.  The ASF licenses this file
* to you under the Apache License, Version 2.0 (the
* "License"); you may not use this file except in compliance
* with the License.  You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing,
* software distributed under the License is distributed on an
* "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
* KIND, either express or implied.  See the License for the
* specific language governing permissions and limitations
* under the License.
*/
const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const root = path.resolve(__dirname, '..');
const candidates = process.env.ZRENDER_DIR
    ? [path.resolve(process.env.ZRENDER_DIR)]
    : [path.join(root, '../zrender'), path.join(root, 'node_modules/zrender')];
const zr = candidates.find(dir => fs.existsSync(path.join(dir, 'src/graphic/HTMLText.ts')));
if (!zr) {
    throw new Error('Missing HTMLText fork. See native-html-text/README.md or set ZRENDER_DIR.');
}
console.log('Building from', zr);
const args = [
    // The installed ZRender package omits its tsconfig. Use the same class-field
    // semantics for both source trees so declarations do not reset inherited styles.
    'src/echarts.all.ts', '--bundle', '--tsconfig=tsconfig.json',
    '--global-name=echarts', '--define:__DEV__=false',
    '--define:process.env.NODE_ENV="production"', '--alias:zrender=' + zr,
    '--outfile=native-html-text/echarts.js'
];
const options = {cwd: root, stdio: 'inherit'};
function compile(args) {
    if (process.env.HTML_TEXT_ESBUILD) {
        execFileSync(process.env.HTML_TEXT_ESBUILD, args, options);
    }
    else {
        execFileSync(process.platform === 'win32' ? 'npx.cmd' : 'npx',
            ['--yes', 'esbuild@0.28.2', ...args], options);
    }
}
compile(args);
const dir = path.join(__dirname, 'showcase');
compile(['native-html-text/showcase/demo.ts', '--bundle', '--target=es2020',
    '--outfile=native-html-text/showcase/demo.js']);
const names = ['demo.ts', 'style.css'];
const sources = Object.fromEntries(names.map(name => [name, fs.readFileSync(path.join(dir, name), 'utf8')]));
const file = path.join(dir, 'demo.js');
fs.writeFileSync(file, 'const sourceFiles = '+JSON.stringify(sources)+';\n'+fs.readFileSync(file, 'utf8'));
