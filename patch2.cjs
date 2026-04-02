const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const target1 = `                {stickerGroups.map(g => (
                  <button 
                    key={g.id}
                    onClick={() => setActiveGroupId(g.id)}
                    className={\`px-3 py-1.5 rounded-full text-sm whitespace-nowrap transition-colors \${activeGroupId === g.id ? 'bg-white text-slate-800 shadow-sm font-medium border border-slate-200' : 'text-slate-500 hover:bg-slate-200/50 border border-transparent'}\`}
                  >
                    {g.name}
                  </button>
                ))}`;

const replacement1 = `                {stickerGroups.map(g => (
                  <div key={g.id} className="relative flex items-center">
                    <button 
                      onClick={() => setActiveGroupId(g.id)}
                      className={\`px-3 py-1.5 rounded-full text-sm whitespace-nowrap transition-colors \${activeGroupId === g.id ? 'bg-white text-slate-800 shadow-sm font-medium border border-slate-200' : 'text-slate-500 hover:bg-slate-200/50 border border-transparent'} \${isManagingStickers && g.id !== 'default' ? 'pr-8' : ''}\`}
                    >
                      {g.name}
                    </button>
                    {isManagingStickers && g.id !== 'default' && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setGroupToDelete(g);
                        }}
                        className="absolute right-1 w-6 h-6 rounded-full bg-red-100 text-red-500 flex items-center justify-center hover:bg-red-200 transition-colors"
                      >
                        <X size={12} strokeWidth={3} />
                      </button>
                    )}
                  </div>
                ))}`;

if (content.includes(target1)) {
  content = content.replace(target1, replacement1);
  fs.writeFileSync('src/App.tsx', content);
  console.log('Patched successfully');
} else {
  console.log('Target not found. Length of target: ' + target1.length);
}
