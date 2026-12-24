# python check_vo.py : pitch and level of each line, old take against new, so nobody changes voice halfway
import json, numpy as np, subprocess
SR=16000
a=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i","vo_full.wav","-ar",str(SR),"-ac","1","-f","f32le","-"],capture_output=True).stdout,np.float32)
def f0(x,lo,hi):
    o=[]
    for i in range(0,len(x)-800,320):
        w=x[i:i+800]
        if np.sqrt((w**2).mean())<.04: continue
        w=w-w.mean(); c=np.correlate(w,w,'full')[799:]; p,q=SR//hi,SR//lo; k=p+np.argmax(c[p:q])
        if c[k]>.5*c[0]: o.append(SR/k)
    return np.median(o) if o else 0
for k,v in json.load(open('lines.json')).items():
    x=a[int(v['at']*SR):int((v['at']+v['dur'])*SR)]
    lo,hi={'T':(180,520),'M':(130,450),'B':(80,350),'D':(70,300),'K':(70,300),'G':(80,350)}[k[0]]
    print(k,v['take'],round(f0(x,lo,hi)),'Hz peak',round(float(abs(x).max()),2),end=' | ')
print()
