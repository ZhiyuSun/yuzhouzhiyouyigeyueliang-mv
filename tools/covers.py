import os
from PIL import Image,ImageDraw,ImageFont,ImageFilter
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
B=Image.open(f'{ROOT}/build/cover_base.png').convert('RGB');OUT=f'{ROOT}/build/social/';os.makedirs(OUT,exist_ok=True)
F=f'{ROOT}/fonts/LXGWWenKai-Medium.ttf'
def crop(w,h):
    r=w/h;H=B.height if h>w else round(B.height*.86);W=round(H*r)
    if W>B.width: W=B.width;H=round(W/r)
    x=(B.width-W)//2;y=(B.height-H)//2 if h>w else round(B.height*.078)
    return B.crop((x,y,x+W,y+H)).resize((w,h),Image.LANCZOS)
def put(im,cx,y,s,size,fill,sw,track):
    f=ImageFont.truetype(F,size);ws=[f.getlength(c) for c in s];tot=sum(ws)+track*(len(s)-1);x=cx-tot/2
    assert x>im.width*.05,(s,x)
    sh=Image.new('RGBA',im.size,(0,0,0,0));d=ImageDraw.Draw(sh);t=Image.new('RGBA',im.size,(0,0,0,0));e=ImageDraw.Draw(t)
    for c,w in zip(s,ws):
        d.text((x,y+size*.05),c,font=f,fill=(6,8,40,235),stroke_width=int(size*.075),stroke_fill=(6,8,40,235));e.text((x,y),c,font=f,fill=fill,stroke_width=sw,stroke_fill=fill);x+=w+track
    im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(size*.085)));im.alpha_composite(t)
CREAM=(255,247,228,255);GOLD=(255,217,128,255);PALE=(222,226,252,255)
L={ # name:(w,h,layout)
 'bilibili_1920x1080':[('把我们唱成一首歌',90,196,CREAM,3,14),('《宇宙只有一个月亮》',324,70,GOLD,1,8)],
 'bilibili_1440x1080':[('把我们唱成一首歌',106,154,CREAM,2,6),('《宇宙只有一个月亮》',300,64,GOLD,1,6)],
 'shipinhao_1080x1260':[('把我们',76,178,CREAM,3,14),('唱成一首歌',254,178,CREAM,3,8),('《宇宙只有一个月亮》',456,60,GOLD,1,6)],
 'shipinhao_1920x1080':None,
 'xiaohongshu_1080x1440':[('把我们',92,180,CREAM,3,16),('唱成一首歌',280,180,CREAM,3,8),('《宇宙只有一个月亮》',500,64,GOLD,1,6)],
 'douyin_1080x1440':None,'douyin_1920x1080':None}
L['shipinhao_1920x1080']=L['douyin_1920x1080']=L['bilibili_1920x1080'];L['douyin_1080x1440']=L['xiaohongshu_1080x1440']
for n,rows in L.items():
    w,h=map(int,n.split('_')[1].split('x'));im=crop(w,h).convert('RGBA')
    for s,y,size,c,sw,tr in rows: put(im,w/2,y,s,size,c,sw,tr)
    im.convert('RGB').save(f'{OUT}cover_{n}.jpg',quality=95,subsampling=0);print(n,Image.open(f'{OUT}cover_{n}.jpg').size)
