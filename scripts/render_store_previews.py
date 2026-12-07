from PIL import Image, ImageDraw, ImageFont, ImageFilter
from pathlib import Path
import math
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'screenshots'; OUT.mkdir(exist_ok=True)
ASSETS=ROOT/'web/assets'
font_path='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
bold_path='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
def F(size,bold=False): return ImageFont.truetype(bold_path if bold else font_path,size)
def gradient(size, top=(7,17,33), bottom=(7,12,24)):
 w,h=size; im=Image.new('RGB',size); p=im.load()
 for y in range(h):
  t=y/max(1,h-1)
  for x in range(w):
   glow=max(0,1-math.sqrt(((x-w*.72)/(w*.75))**2+((y-h*.05)/(h*.65))**2))
   p[x,y]=tuple(int(top[i]*(1-t)+bottom[i]*t+glow*[10,24,34][i]) for i in range(3))
 return im
def rr(d,box,r,fill,outline=None,width=1): d.rounded_rectangle(box,radius=r,fill=fill,outline=outline,width=width)
def txt(d,xy,s,size=22,fill=(240,245,252),bold=False,anchor=None,rtl=False):
 try:d.text(xy,s,font=F(size,bold),fill=fill,anchor=anchor,direction='rtl' if rtl else None,language='fa' if rtl else None,stroke_width=0)
 except Exception:d.text(xy,s,font=F(size,bold),fill=fill,anchor=anchor)
def fit_cover(im,box):
 x,y,w,h=box; target=w/h; ratio=im.width/im.height
 if ratio>target:
  nw=int(im.height*target); l=(im.width-nw)//2; im=im.crop((l,0,l+nw,im.height))
 else:
  nh=int(im.width/target); t=(im.height-nh)//2; im=im.crop((0,t,im.width,t+nh))
 return im.resize((w,h),Image.Resampling.LANCZOS)
def header(im, portrait=False):
 d=ImageDraw.Draw(im); w,h=im.size
 d.line((32,104,w-32,104),fill=(34,55,78),width=2)
 logo=Image.open(ASSETS/'icon-192.png').convert('RGBA').resize((58,58))
 x=w-90 if portrait else 42
 im.paste(logo,(x,22),logo)
 if portrait:
  txt(d,(w-112,42),'MULTI-SPORT',18,(248,250,255),True,anchor='ra')
  txt(d,(w-112,66),'CHAMPIONSHIP 3D',12,(255,195,73),True,anchor='ra')
 else:
  txt(d,(116,43),'MULTI-SPORT',20,(248,250,255),True)
  txt(d,(116,69),'CHAMPIONSHIP 3D',11,(255,195,73),True)
 rr(d,(w-235 if not portrait else 26,34,w-175 if not portrait else 90,78),18,(17,38,61),(56,83,112),1)
 txt(d,(w-205 if not portrait else 58,56),'EN',14,(232,241,251),True,anchor='mm')
 return d

def home_landscape(path):
 w,h=1600,900; im=gradient((w,h)); d=header(im)
 # Hero card: real promotional art on the right, dark readable text area on the left
 rr(d,(38,128,1562,493),26,(12,29,49),(52,78,104),1)
 art=Image.open(ASSETS/'hero-poster-source.png').convert('RGB')
 art=fit_cover(art,(780,128,780,365))
 mask=Image.new('L',(780,365),0); md=ImageDraw.Draw(mask); md.rounded_rectangle((0,0,779,364),radius=24,fill=255)
 im.paste(art,(780,128),mask)
 overlay=Image.new('RGBA',(780,365),(0,0,0,0)); od=ImageDraw.Draw(overlay)
 for x in range(780):
  a=int(238*max(0,min(1,1-x/780)))
  od.line((x,0,x,365),fill=(7,19,35,a))
 im.paste(overlay,(780,128),overlay)
 d=ImageDraw.Draw(im)
 txt(d,(90,175),'SEASON ONE  ·  OFFLINE CHAMPIONSHIP',16,(88,216,178),True)
 txt(d,(90,234),'MULTI-SPORT',52,(247,249,252),True)
 txt(d,(90,293),'CHAMPIONSHIP 3D',44,(255,192,70),True)
 txt(d,(90,344),'یک قهرمانی، ۱۷ رشته ورزشی؛ مهارتت را ثابت کن.',23,(220,231,242),True,rtl=True)
 rr(d,(90,397,290,451),13,(255,190,68));txt(d,(190,424),'شروع مسابقه  ▶',19,(30,32,39),True,anchor='mm',rtl=True)
 txt(d,(330,425),'قابل بازی آفلاین  ·  رکورد شخصی  ·  مسابقات مهارتی',15,(173,192,211),False,anchor='lm',rtl=True)
 txt(d,(1555,540),'ورزش‌ها',29,(248,250,253),True,anchor='ra',rtl=True)
 cards=[('BB','بسکتبال','شوت دقیق و رقابت سریع'),('TN','تنیس','رالی و ضربه زمان‌بندی'),('BX','بوکس','حمله و دفاع'),('GF','گلف','قدرت و دقت'),('BD','بدمینتون','بازگرداندن سریع شاتل'),('TT','تنیس روی میز','رالی سریع')]
 x0=38; gap=16; cw=242; y0=590; ch=205
 for i,(ico,name,desc) in enumerate(cards):
  x=x0+i*(cw+gap); rr(d,(x,y0,x+cw,y0+ch),18,(14,30,49),(43,64,87),1)
  rr(d,(x+18,y0+18,x+72,y0+72),14,(29,53,75))
  txt(d,(x+45,y0+45),ico,18,(255,197,82),True,anchor='mm')
  txt(d,(x+cw-17,y0+112),name,19,(244,248,252),True,anchor='ra',rtl=True)
  txt(d,(x+cw-17,y0+147),desc,12,(145,165,188),False,anchor='ra',rtl=True)
  txt(d,(x+21,y0+180),'↗',18,(255,196,86),True)
 txt(d,(1550,850),'Created by Hamid & Hamed Yarali',13,(139,158,181),False,anchor='ra')
 im.save(path)

def draw_court(d,box):
 x,y,w,h=box
 # arena backdrop
 rr(d,box,22,(16,38,57),(75,104,126),2)
 for i in range(16):
  xx=x+25+i*(w-50)/15
  d.ellipse((xx-3,y+42,xx+3,y+48),fill=(255,211,129))
 d.rectangle((x+1,y+72,x+w-1,y+150),fill=(18,43,61))
 for row in range(3):
  for j in range(42):
   xx=x+14+j*(w-28)/41; yy=y+92+row*20
   d.ellipse((xx-3,yy-3,xx+3,yy+3),fill=[(107,145,166),(191,126,91),(199,192,150)][(j+row)%3])
 # court perspective
 d.polygon([(x+95,y+170),(x+w-95,y+170),(x+w-20,y+h-25),(x+20,y+h-25)],fill=(176,100,51))
 d.line([(x+95,y+170),(x+w-95,y+170),(x+w-20,y+h-25),(x+20,y+h-25),(x+95,y+170)],fill=(255,220,172),width=5)
 cx=x+w//2; cy=y+300
 d.ellipse((cx-100,cy-65,cx+100,cy+65),outline=(255,222,180),width=4)
 d.line((cx,y+175,cx,y+h-25),fill=(255,222,180),width=4)
 # hoop
 hx=x+w-145; hy=y+183
 d.line((hx+35,hy-45,hx+35,hy+75),fill=(225,232,241),width=7)
 d.rectangle((hx-10,hy-55,hx+88,hy-45),fill=(239,246,251))
 d.ellipse((hx+17,hy-42,hx+61,hy-18),outline=(242,172,54),width=4)
 # athletes silhouettes
 for px,col in [(x+w*.37,(208,58,66)),(x+w*.62,(51,108,177))]:
  yy=y+h-42
  d.ellipse((px-18,yy-119,px+18,yy-83),fill=(184,132,100))
  rr(d,(px-24,yy-82,px+24,yy-27),9,col)
  d.line((px-14,yy-28,px-27,yy),fill=(229,231,232),width=12)
  d.line((px+14,yy-28,px+29,yy),fill=(229,231,232),width=12)
 d.ellipse((cx-12,cy-13,cx+12,cy+11),fill=(233,127,45),outline=(89,49,26),width=2)

def gameplay_landscape(path):
 w,h=1600,900; im=gradient((w,h));d=header(im)
 txt(d,(1550,151),'مسابقه بسکتبال',29,(250,251,253),True,anchor='ra',rtl=True)
 txt(d,(1550,185),'CHAMPIONSHIP EVENT · ROUND 01',13,(255,190,72),True,anchor='ra')
 draw_court(d,(40,220,1110,590))
 # score strip
 rr(d,(1175,220,1560,395),20,(13,29,48),(50,72,97))
 txt(d,(1368,259),'امتیاز',16,(164,182,204),True,anchor='mm',rtl=True)
 txt(d,(1290,328),'06',46,(255,255,255),True,anchor='mm')
 txt(d,(1440,328),'03',46,(255,194,81),True,anchor='mm')
 txt(d,(1368,366),'شما                  حریف',13,(161,180,201),False,anchor='mm',rtl=True)
 rr(d,(1175,414,1560,550),20,(13,29,48),(50,72,97))
 txt(d,(1535,450),'هدف مسابقه',14,(255,194,81),True,anchor='ra',rtl=True)
 rr(d,(1200,480,1534,492),7,(37,55,78));rr(d,(1200,480,1370,492),7,(72,200,176))
 txt(d,(1535,520),'۶ از ۱۲ امتیاز',13,(185,200,218),False,anchor='ra',rtl=True)
 rr(d,(1175,570,1560,760),20,(13,29,48),(50,72,97))
 txt(d,(1368,615),'کنترل بازی',16,(247,248,252),True,anchor='mm',rtl=True)
 rr(d,(1202,655,1338,720),13,(30,50,73),(75,100,128));txt(d,(1270,687),'دریبل',16,(229,237,246),True,anchor='mm',rtl=True)
 rr(d,(1350,645,1535,730),15,(255,194,76));txt(d,(1442,687),'شوت  ⟶',21,(31,31,34),True,anchor='mm',rtl=True)
 txt(d,(1555,815),'زمان‌بندی دقیق، امتیاز بیشتر',15,(167,185,203),False,anchor='ra',rtl=True)
 txt(d,(1550,858),'Created by Hamid & Hamed Yarali',12,(124,148,174),False,anchor='ra')
 im.save(path)

def portrait_home(path):
 w,h=900,1600; im=gradient((w,h));d=header(im,True)
 rr(d,(22,125,878,595),26,(10,25,43),(48,69,92),2)
 art=Image.open(ASSETS/'hero-poster-source.png').convert('RGB')
 art=fit_cover(art,(22,125,856,470))
 mask=Image.new('L',(856,470),0);md=ImageDraw.Draw(mask);md.rounded_rectangle((0,0,855,469),radius=25,fill=255)
 im.paste(art,(22,125),mask)
 fade=Image.new('RGBA',(856,470),(0,0,0,0));fd=ImageDraw.Draw(fade)
 for y in range(470):
  a=int(236*max(0,(y-160)/310));fd.line((0,y,856,y),fill=(6,17,33,a))
 im.paste(fade,(22,125),fade);d=ImageDraw.Draw(im)
 txt(d,(62,410),'SEASON ONE · OFFLINE',14,(87,219,179),True)
 txt(d,(62,466),'MULTI-SPORT',42,(246,248,252),True)
 txt(d,(62,516),'CHAMPIONSHIP 3D',30,(255,195,76),True)
 txt(d,(840,555),'یک قهرمانی، ۱۷ رشته ورزشی',18,(227,236,245),True,anchor='ra',rtl=True)
 rr(d,(62,620,370,683),14,(255,194,75));txt(d,(216,651),'شروع مسابقه  ▶',20,(32,31,31),True,anchor='mm',rtl=True)
 txt(d,(840,735),'ورزش‌ها',29,(245,248,253),True,anchor='ra',rtl=True)
 cards=[('BB','بسکتبال'),('TN','تنیس'),('BX','بوکس'),('GF','گلف'),('BD','بدمینتون'),('TT','تنیس روی میز'),('AT','دوومیدانی'),('SW','شنا')]
 cw=405; ch=140; gap=18; y0=780
 for i,(ico,name) in enumerate(cards):
  col=i%2; row=i//2; x=22+col*(cw+18); y=y0+row*(ch+gap)
  rr(d,(x,y,x+cw,y+ch),18,(14,30,49),(43,64,87),1)
  rr(d,(x+20,y+20,x+85,y+85),16,(29,53,75));txt(d,(x+52,y+53),ico,17,(255,197,82),True,anchor='mm')
  txt(d,(x+cw-18,y+66),name,21,(245,248,253),True,anchor='ra',rtl=True)
  txt(d,(x+26,y+111),'↗',22,(255,196,86),True)
 txt(d,(855,1535),'Created by Hamid & Hamed Yarali',13,(150,168,190),False,anchor='ra')
 # bottom nav mock
 rr(d,(22,1550,878,1595),17,(10,21,37),(39,58,80))
 for x,label,icon in [(100,'خانه','⌂'),(285,'حرفه‌ای','🏆'),(450,'بازی','▶'),(620,'رویدادها','⚑'),(790,'پروفایل','◉')]:
  txt(d,(x,1572),icon,20,(255,195,75),True,anchor='mm');
 im.save(path)

def portrait_career(path):
 w,h=900,1600; im=gradient((w,h));d=header(im,True)
 txt(d,(850,165),'مسیر تو تا قهرمانی',30,(248,250,253),True,anchor='ra',rtl=True)
 txt(d,(850,205),'CAREER HUB · PLAYER PROGRESSION',14,(255,195,75),True,anchor='ra')
 rr(d,(24,250,876,520),23,(18,43,65),(56,85,110),2)
 rr(d,(55,300,225,470),23,(241,175,59));txt(d,(140,342),'LEVEL',18,(31,32,33),True,anchor='mm');txt(d,(140,400),'03',54,(31,32,33),True,anchor='mm');txt(d,(140,446),'560 XP',17,(31,32,33),True,anchor='mm')
 txt(d,(820,330),'امتیاز تجربه',20,(240,246,251),True,anchor='ra',rtl=True)
 rr(d,(275,372,820,391),10,(40,60,82));rr(d,(275,372,520,391),10,(71,199,176));txt(d,(820,430),'۲۸۰ از ۵۰۰ XP',16,(170,190,210),False,anchor='ra',rtl=True)
 txt(d,(850,580),'رکوردهای شخصی',27,(248,250,253),True,anchor='ra',rtl=True)
 recs=[('BB','بسکتبال','18'),('TN','تنیس','15'),('BX','بوکس','12'),('BD','بدمینتون','10'),('AT','دوومیدانی','22'),('GF','گلف','8')]
 for i,(ico,name,val) in enumerate(recs):
  col=i%2;row=i//2;x=24+col*432;y=630+row*180
  rr(d,(x,y,x+410,y+150),18,(14,29,48),(45,67,91))
  txt(d,(x+40,y+47),ico,17,(255,197,82),True,anchor='mm');txt(d,(x+380,y+48),name,19,(242,247,252),True,anchor='ra',rtl=True)
  txt(d,(x+380,y+110),val,37,(255,194,75),True,anchor='ra')
  txt(d,(x+35,y+118),'BEST SCORE',10,(138,157,179),True)
 rr(d,(24,1210,876,1415),20,(15,30,48),(47,70,95))
 txt(d,(830,1258),'پیشرفت ذخیره‌شده',21,(248,250,253),True,anchor='ra',rtl=True)
 txt(d,(830,1310),'نتایج و رکوردهای مسابقات روی دستگاه نگهداری می‌شوند.',15,(165,183,203),False,anchor='ra',rtl=True)
 txt(d,(855,1535),'Created by Hamid & Hamed Yarali',13,(150,168,190),False,anchor='ra')
 rr(d,(22,1550,878,1595),17,(10,21,37),(39,58,80));txt(d,(450,1572),'⌂       🏆       ▶       ⚑       ◉',23,(255,195,75),True,anchor='mm')
 im.save(path)

home_landscape(OUT/'store-home-1600x900.png')
gameplay_landscape(OUT/'store-gameplay-1600x900.png')
portrait_home(OUT/'store-home-900x1600.png')
portrait_career(OUT/'store-career-900x1600.png')
print('Rendered preview images:',*[p.name for p in OUT.glob('store-*.png')])
