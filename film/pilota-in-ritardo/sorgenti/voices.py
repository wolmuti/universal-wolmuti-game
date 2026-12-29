import sys,os,hashlib,numpy as np,soundfile as sf,shutil
from scipy.signal import resample
sys.path.insert(0,'../tts')
from script import *
D='../tts/kokoro-multi-lang-v1_0/'
def key(w,t): return f"v/{w}-{hashlib.md5((t+str(CAST[w])+'2').encode()).hexdigest()[:10]}.wav"
L=[(x[0],x[1].lstrip('&')) for x in S if isinstance(x,tuple)]
if __name__=='__main__':
    i=int(sys.argv[1]);import sherpa_onnx as s
    o=np.fromfile(D+'voices.bin','float32').reshape(-1,510,256).copy()
    # timbri nuovi: miscele fra voci italiane e altre dello stesso modello
    o[50]=.65*o[35]+.35*o[3];o[51]=.65*o[36]+.35*o[18];o[52]=.6*o[35]+.4*o[21];o.tofile(f'v/voices{i}.bin')
    m=s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(kokoro=s.OfflineTtsKokoroModelConfig(model=D+'model.onnx',voices=f'v/voices{i}.bin',tokens=D+'tokens.txt',data_dir=D+'espeak-ng-data',lexicon=D+'lexicon-us-en.txt,'+D+'lexicon-zh.txt',lang='it'),num_threads=1)))
    for w,t in sorted(set(L))[i::4]:
        f=key(w,t)
        if os.path.exists(f): continue
        sid,sp,st=CAST[w];r=2**(st/12);a=m.generate(t,sid=sid,speed=sp/r);x=np.array(a.samples)
        x=resample(x,int(len(x)/r*2)) # 48 kHz, più acuto o più grave
        e=np.abs(x)>.012*max(1e-6,np.abs(x).max()*4);k=np.where(e)[0];x=x[max(0,k[0]-1500):k[-1]+4000]
        x=x/np.sqrt((x[np.abs(x)>.02]**2).mean())*.13;sf.write(f,np.tanh(x*1.1)/1.1,48000)
