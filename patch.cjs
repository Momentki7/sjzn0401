const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const target1 = `                   {msg.sender === 'ai' ? (
                     chat.avatar ? (
                       <img src={chat.avatar} className="w-10 h-10 rounded-2xl object-cover border border-slate-100 shadow-sm bg-slate-100" />
                     ) : (
                       <div className="w-10 h-10 rounded-2xl bg-slate-100 border border-slate-200 shadow-sm flex items-center justify-center text-slate-400">
                         <User size={20} />
                       </div>
                     )
                   ) : (
                     <div className="w-10 h-10 rounded-2xl bg-blue-100 border border-blue-200 shadow-sm flex items-center justify-center text-blue-500">
                       <User size={20} />
                     </div>
                   )}`;

const replacement1 = `                   {msg.sender === 'ai' ? (
                     chat.avatar ? (
                       <img src={chat.avatar} className="w-10 h-10 object-cover border border-slate-100 shadow-sm bg-slate-100 flex-shrink-0" style={{ borderRadius: \`\${chat.avatarRadius === undefined ? 24 : chat.avatarRadius / 2}%\` }} />
                     ) : (
                       <div className="w-10 h-10 bg-slate-100 border border-slate-200 shadow-sm flex items-center justify-center text-slate-400 flex-shrink-0" style={{ borderRadius: \`\${chat.avatarRadius === undefined ? 24 : chat.avatarRadius / 2}%\` }}>
                         <User size={20} />
                       </div>
                     )
                   ) : (
                     chat.userAvatar ? (
                       <img src={chat.userAvatar} className="w-10 h-10 object-cover border border-slate-100 shadow-sm bg-slate-100 flex-shrink-0" style={{ borderRadius: \`\${chat.avatarRadius === undefined ? 24 : chat.avatarRadius / 2}%\` }} />
                     ) : (
                       <div className="w-10 h-10 bg-slate-100 border border-slate-200 shadow-sm flex items-center justify-center text-slate-400 flex-shrink-0" style={{ borderRadius: \`\${chat.avatarRadius === undefined ? 24 : chat.avatarRadius / 2}%\` }}>
                         <User size={20} />
                       </div>
                     )
                   )}`;

if (content.includes(target1)) {
  content = content.replace(target1, replacement1);
  fs.writeFileSync('src/App.tsx', content);
  console.log('Patched successfully');
} else {
  console.log('Target not found. Length of target: ' + target1.length);
}
