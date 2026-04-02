const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace(/bg-blue-500/g, 'bg-slate-500');
content = content.replace(/text-blue-500/g, 'text-slate-800');
content = content.replace(/border-blue-500/g, 'border-slate-800');
content = content.replace(/ring-blue-500/g, 'ring-slate-800');
content = content.replace(/bg-blue-600/g, 'bg-slate-600');
content = content.replace(/text-blue-600/g, 'text-slate-800');
content = content.replace(/bg-blue-50/g, 'bg-slate-100');

fs.writeFileSync('src/App.tsx', content);
console.log('Patched colors successfully');
