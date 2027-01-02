import sherpa_onnx as s, soundfile as sf, numpy as np, json, glob, subprocess
d=glob.glob('/tmp/w/st/*')[0]+'/'
c=s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(supertonic=s.OfflineTtsSupertonicModelConfig(duration_predictor=d+'duration_predictor.int8.onnx',text_encoder=d+'text_encoder.int8.onnx',vector_estimator=d+'vector_estimator.int8.onnx',vocoder=d+'vocoder.int8.onnx',tts_json=d+'tts.json',unicode_indexer=d+'unicode_indexer.bin',voice_style=d+'voice.bin'),num_threads=4))
t=s.OfflineTts(c); st=json.load(open('/mnt/project-files/gioco-colori/src/lang/it.json'))['stories']['cat'][1:]
def save(n,parts,sr):
  sf.write(n+'.wav',np.concatenate([np.concatenate([p,np.zeros(int(sr*.55))]) for p in parts]),sr)
def pitch(n,sr):
  x=sf.read(n+'.wav')[0];f=[]
  w=int(sr*.04)
  for i in range(0,len(x)-w,w):
    y=x[i:i+w]
    if (y**2).mean()<1e-3: continue
    a=np.correlate(y,y,'full')[w-1:];lo,hi=int(sr/450),int(sr/70);k=lo+a[lo:hi].argmax()
    if a[k]>.5*a[0]: f.append(sr/k)
  print(n,round(len(x)/sr,1),'s f0',round(np.median(f)) if f else None,'peak',round(abs(x).max(),2))
for sid in range(10):
  P=[];sr=0
  for x in st:
    g=s.GenerationConfig();g.sid=sid;g.num_steps=16;g.speed=.92;g.extra['lang']='it'
    a=t.generate(x.replace('’',"'"),g);P.append(np.array(a.samples));sr=a.sample_rate
  save(f's{sid}',P,sr);pitch(f's{sid}',sr)
from kokoro_onnx import Kokoro
k=Kokoro('ko/k.onnx','ko/v.bin')
for v in('if_sara','im_nicola'):
  P=[k.create(x.replace('’',"'"),voice=v,speed=.9,lang='it')[0] for x in st];save(v,P,24000);pitch(v,24000)
