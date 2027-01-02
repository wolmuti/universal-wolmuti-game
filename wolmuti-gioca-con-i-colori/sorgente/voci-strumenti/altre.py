# Altre lingue: una voce Supertonic per tutte, una riga = un file
import sherpa_onnx as s, numpy as np, json, glob, sys, os, soundfile as sf
d=glob.glob('/tmp/w/st/*')[0]+'/'
c=s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(supertonic=s.OfflineTtsSupertonicModelConfig(duration_predictor=d+'duration_predictor.int8.onnx',text_encoder=d+'text_encoder.int8.onnx',vector_estimator=d+'vector_estimator.int8.onnx',vocoder=d+'vocoder.int8.onnx',tts_json=d+'tts.json',unicode_indexer=d+'unicode_indexer.bin',voice_style=d+'voice.bin'),num_threads=1))
t=s.OfflineTts(c)
def say(x,l,sid=1):
  g=s.GenerationConfig();g.sid=sid;g.num_steps=16;g.speed=.95;g.extra['lang']=l
  a=t.generate(x.replace('’',"'"),g);return np.array(a.samples,dtype='float32'),a.sample_rate
if __name__=='__main__':
  l=sys.argv[1];st=json.load(open(f'/mnt/project-files/gioco-colori/src/lang/{l}.json'))['stories'];o=f'/tmp/w/alt/{l}';os.makedirs(o,exist_ok=True)
  for k,v in st.items():
    for i,x in enumerate(v[1:],1):
      f=f'{o}/{k}-{i}.wav'
      if os.path.exists(f): continue
      y,sr=say(x,l);sf.write(f+'.tmp',y,sr,format='WAV');os.rename(f+'.tmp',f)
  print(l,'fatto',flush=True)
