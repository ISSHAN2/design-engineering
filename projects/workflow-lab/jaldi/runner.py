from PIL import Image,ImageDraw,ImageFont
import subprocess, math,os
font='arialbd.ttf' if os.name=='nt' else '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
def F(s):return ImageFont.truetype(font,s)
f,b=F(17),F(25)
p=subprocess.Popen('ffmpeg -loglevel error -y -f rawvideo -pix_fmt rgb24 -s 360x640 -r 30 -i - -vf scale=720:1280 -preset ultrafast -pix_fmt yuv420p gameplay.mp4'.split(),stdin=subprocess.PIPE)
for i in range(240):
 t=i/30
 im=Image.new('RGB',(360,640),'#ffd6a0');d=ImageDraw.Draw(im)
 def txt(x,y,s,c='white',fn=f):d.text((x,y),s,font=fn,fill=c,anchor='mm',stroke_width=2,stroke_fill='#241938')
 def dot(x,y,r,c):d.ellipse((x-r,y-r,x+r,y+r),fill=c)
 for k in range(12):
  h=100+(k*43)%80;d.rectangle((k*32,h,k*32+30,240),'#ae8193')
 d.polygon([(0,640),(0,390),(150,210),(210,210),(360,390),(360,640)],'#43415b')
 for j in range(15):
  z=((j+t*4)%15/15)**2
  for a in (-1,1):
   x=180+a*(33+350*z);y=210+420*z
   d.line((x,y,x+a*12*z,y+18*z),'#fff3b8',int(5*z)+1)
 def coin(x,y,r):
  dot(x,y,r,'#fe9223');dot(x,y,r*.78,'#ffe756');d.line((x,y-r*.5,x,y+r*.5),'#df8212',3)
 q=max(0,min(1,(t-2)*2));X=180+85*q
 for a,s,c in [(-1,'MONEY','#ffbc36'),(1,'FAME','#52e2da')]:
  x=180+a*81
  if t<3:
   d.rounded_rectangle((x-56,245,x+56,283),9,'#241938');txt(x,264,s,c)
 for j in range(9):
  q1=max(0,min(1,(t-3-j*.18)/.68))
  x=96+(X-96)*q1;y=310+j*19+(455-310-j*19)*q1-85*math.sin(q1*math.pi)
  if q1<1:coin(x,y,10)
 if t<3:txt(265,395,'★','#59fff2',F(48))
 n=sum(t>=3.68+j*.18 for j in range(9))
 y=455+3*math.sin(t*20)
 dot(X,y+44,15,'#29253b')
 for a in (-1,1):
  d.line((X+a*6,y+16,X+a*11,y+37+a*9*math.sin(t*10)),'#151c34',9)
  d.line((X+a*9,y-9,X+a*19,y+4-a*11*math.sin(t*10)),'#ffa464',7)
 d.rounded_rectangle((X-13,y-16,X+13,y+17),6,'#5faaff');dot(X,y-26,14,'#262238')
 d.rectangle((0,0,360,60),'#241938');txt(72,31,'COINS  '+str(n),'#ffd753');txt(276,31,'FAME  '+str(int(t>=3)),'#58eadd')
 txt(180,95,'Paisa ya fame?' if t<3 else ('Paisa follows!' if t<5.6 else '9 coins. Zero detours.'),'white',b)
 txt(180,562,'CONCEPT DEMO')
 p.stdin.write(im.tobytes())
p.stdin.close();assert p.wait()==0
