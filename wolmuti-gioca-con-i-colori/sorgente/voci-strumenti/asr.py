import sherpa_onnx as s,soundfile as sf,glob,json,re,subprocess,sys,difflib
d=glob.glob('/tmp/w/asr/*')[0]+'/small-'
r=s.OfflineRecognizer.from_whisper(encoder=d+'encoder.int8.onnx',decoder=d+'decoder.int8.onnx',tokens=d+'tokens.txt',language='it',num_threads=2)
n=lambda x:re.findall(r'\w+',x.lower())
ref=n(' '.join(json.load(open('/mnt/project-files/gioco-colori/src/lang/it.json'))['stories']['cat'][1:]))
for f in sorted(sys.argv[1:]):
  x,sr=sf.read(f,dtype='float32'); out=[]
  m=int(len(x)*.52); q=int(sr*.3) 
  # taglia nella pausa piu silenziosa vicino a meta
  k=min(range(int(len(x)*.4),int(len(x)*.6),q//6),key=lambda i:(x[i:i+q]**2).sum())+q//2
  for y in(x[:k],x[k:]):
    a=r.create_stream();a.accept_waveform(sr,y);r.decode_stream(a);out+=n(a.result.text)
  diffs=[(ref[a:b],out[c:e]) for t,a,b,c,e in difflib.SequenceMatcher(None,ref,out).get_opcodes() if t!='equal']
  print(f,sum(max(len(a),len(b)) for a,b in diffs),[' '.join(a)+'>'+' '.join(b) for a,b in diffs])
