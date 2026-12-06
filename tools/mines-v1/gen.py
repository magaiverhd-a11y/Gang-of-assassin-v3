import re, os
HERE=os.path.dirname(os.path.abspath(__file__))
S=os.path.join(HERE,'src')+'/'
util=open(S+'01-util.js').read()
util=util[util.index('const VW=960'):]
util=util.replace("const cv=document.getElementById('cv'),ctx=cv.getContext('2d',{alpha:false});\nlet DPR=1,CS=1;\n","")
art=open(S+'02-art.js').read()
defs=open(S+'03-defs.js').read()
play=open(S+'10-play.js').read()
exitSign=re.search(r'function exitSign.*',play).group(0)
m=open(S+'11-map1.js').read()
a=m.index('M.layers=[')
head=m[:a];body=m[a+len('M.layers=['):]
parts=re.split(r'\n (?=mk\(|playLayer\()',body)
keep={}
for p in parts:
    mm=re.match(r"mk\('(\w+)'",p)
    if mm: keep[mm.group(1)]=p.rstrip().rstrip(',').rstrip()
def strip_end(p):
    p=p.rstrip()
    if p.endswith('];\n})();') or p.endswith('})();'): pass
    return p
order=['sky','peaks','landmark','haze','mid','works','relics','bank','veil']
ext={'peaks':(-260,300),'landmark':(-330,300),'haze':(0,175),'mid':(-300,300),'works':(10,300),'relics':(-150,330),'bank':(0,300)}
L=[]
for k in order:
    p=keep[k]
    if k in ext:
        p=p.replace("mk('%s',"%k,"Object.assign(mk('%s',"%k,1)
        p=p+",{ctop:%d,cbot:%d})"%ext[k]
    L.append(p)
L.append("mk('tiles','TILES: the game\\'s own platforms (unchanged) + Mine Mouth portal frame, exit sign and trail sign behind them',1,1,{play:1,grp:'Playfield'})")
L.append("mk('front1','FRONT 1 (over the hero, stuck to the world at parallax 1.0): snowy rocks with pines, icicles under the viaduct, tall gorge pines; each fades to 50% when a body is behind it',1,1,{front:1,grp:'Front'})")
L.append("mk('front2','FRONT 2 (weather, world space at parallax 1.0): falling snow, soft near flakes, birds',1,1,{front:1,grp:'Front'})")
head=head.replace('(function(){','function buildMap1(){',1)
head=head.replace("const M=addMap({","const M=({",1)
map1=head+'M.layers=[\n '+',\n '.join(L)+'\n];\nM.playIndex=M.layers.findIndex(l=>l.play);M.C=C;return M}\n'
eng=open(S+'90-engine-game.js').read()
out='''// @ts-nocheck
/* Khaz-Vaelor · Corrupted Mines (Stage 9) · background v1 for ROOM 1 (Ironspine Foothills & Mine Mouth).
   Generated from the v4 art source by tools/mines-v1/gen.py; edit the sources there, not here.
   Code-built canvas only: no images, no AI art, no ctx.filter. */
let _art=null;
export function getMinesV1Art(){if(!_art)_art=createMinesV1Art();return _art}
function createMinesV1Art(){
'''+util+'\n'+art+'\n'+defs+'\n'+exitSign+'\n'+map1+'\n'+eng+'\n}\n'
open(os.path.join(HERE,'..','..','src','game','minesV1','minesV1Art.js'),'w').write(out)
print(len(out))
