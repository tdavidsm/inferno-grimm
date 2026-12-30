// Run with node tests/player-baseline.cjs from a complete repository checkout.
const fs=require('node:fs');
const crypto=require('node:crypto');
const assert=require('node:assert/strict');

const expected={
 'simulation.js':'8e911cb916e6da0bdc63dc101ade16bc9bd3fce5',
 'knight.png':'b8935271b3b19a9af65bc50cfceb07997b705bd3',
 'wings.png':'e6ee3b99b66e69210a925fc2614ffb586d82e174',
 'shade-dash.png':'b3f5ebf52c296f51b8dde4fd61b38aabacb54d4a',
 'shade-soul.png':'0ee0ca85b5de072a4ef9fe0eb08f2ef7a2e691b7',
 'abyss-shriek.png':'b6bb9d136b9e2e58dc0798486f473b8202f7db87',
 'descending-dark.png':'d53467af716cea1a9cae44352f138a9f5a8e3712'
};

function gitBlobSha(bytes){
 const header=Buffer.from(`blob ${bytes.length}\0`);
 return crypto.createHash('sha1').update(header).update(bytes).digest('hex');
}

const files=[];
for(const [path,want] of Object.entries(expected)){
 assert(fs.existsSync(path),`missing baseline file: ${path}`);
 const bytes=fs.readFileSync(path),actual=gitBlobSha(bytes);
 assert.equal(actual,want,`${path} differs from the immutable main baseline`);
 files.push({path,bytes:bytes.length,gitBlobSha:actual,pass:true});
}

console.log(JSON.stringify({baseline:'main',files,pass:true},null,2));
