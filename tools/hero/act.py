from v4 import *
import glob,sys
F=ImageFont.truetype('/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc',12)
bs=sorted(os.path.basename(f)[:-4] for f in glob.glob(B_+'*.png') if '頭' not in f and '矮' not in f and os.path.basename(f)!='女人類.png')+['男矮人']*3
hs={g:[n for n in C if n in TOP and n.split('-')[1][0]==g and n[:2]!='矮人'] for g in '男女'}
MM={k:dict(MAP) for k in '甲乙丙丁'}
for k in '乙丙': MM[k][18]=3
MM['丁'].update({20:0,21:5,22:5,23:5})
def kind(n):
    j=n[1:]
    return '乙' if j in('法師','弓手','火槍手','大法師','獵人','靈獸使','狙擊手','砲術師') else '丙' if j in('盜賊','影刺客','怪盜') else '丁' if j=='吟遊詩人' else '甲'
if __name__=='__main__':
    pg=int(sys.argv[1]); o=Image.new('RGB',(24*92,(10 if pg==9 else 19)*100),(120,135,120)); d=ImageDraw.Draw(o); ct={'男':0,'女':0}
    if pg==9: bs=['男騎士','男天使','女暗精靈','男暗精靈','女火精靈','男火精靈','女獸族','男獸族','男不死','男血族']; hs={'男':[n for n in C if '-男' in n and n in TOP][3:],'女':['暗精靈-女2','火精靈-女2','獸族-女2']}; hs['男']=['血族-男2','天使-男2','暗精靈-男2','火精靈-男2','獸族-男2','不死族-男2','血族-男3']
    for t,n in enumerate(bs):
        g=n[0]; h=hs[g][ct[g]%len(hs[g])] if '矮' not in n else '矮人-男'+str(t-53); ct[g]+=1
        if pg!=9 and t//19!=pg: continue
        Y=t%(10 if pg==9 else 19)*100
        for i in range(24):
            b=c6(L(n),i); y,x=neck(b,g,i,'矮' in n); w=go(h,n,i,MM[kind(n)]); w=w.crop((x-46,y-65,x+46,y+35)); o.paste(w,(i*92,Y),w)
        d.text((1,Y+86),n+' '+h,font=F,fill=(255,255,0))
    o.save(f'a{pg}.png')
