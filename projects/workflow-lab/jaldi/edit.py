import subprocess,sys,os
font='C\\:/Windows/Fonts/arialbd.ttf' if os.name=='nt' else '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
def caption(s,y,size):
 return f"drawtext=fontfile='{font}':text='{s}':fontsize={size}:fontcolor=white:borderw=4:bordercolor=0x241938:x=(w-tw)/2:y={y}"
inputs=[];parts=[]
for i,(file,secs) in enumerate([(sys.argv[1],2),(sys.argv[2],8)]):
 inputs+=['-i',file]
 parts.append(f'[{i}:v]scale=720:1280:force_original_aspect_ratio=increase,crop=720:1280,setsar=1,fps=30,tpad=stop_mode=clone:stop_duration={secs},trim=duration={secs},setpts=PTS-STARTPTS,format=yuv420p'+(','+caption('CONCEPT DEMO',1100,29) if i==0 else '')+f'[v{i}]')
parts+=['color=c=0x241938:s=720x1280:d=2:r=30,'+caption('Jaldi the Late',510,74)+','+caption('Play the demo',665,42)+'[end]','[v0][v1][end]concat=n=3:v=1:a=0[out]']
subprocess.run(['ffmpeg','-loglevel','error','-y',*inputs,'-filter_complex',';'.join(parts),'-map','[out]','-c:v','libx264','-preset','veryfast','-crf','18','-movflags','+faststart','ad.mp4'],check=True)
