"""Original, self-contained SVG keepsakes. Run only when editing the artwork."""
from pathlib import Path
from math import sin, cos, pi
import random

OUT = Path(__file__).resolve().parent.parent / 'assets' / 'gifts'
OUT.mkdir(parents=True, exist_ok=True)
PAPER, GREEN, RED, PINK, GOLD = '#f8f0df', '#254c3d', '#7c2d36', '#eac9c3', '#e5c985'

def text(x, y, value, size=48, color=GREEN, italic=False, anchor='middle'):
    return f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-family="Georgia,serif" font-size="{size}" fill="{color}"{chr(32)+"font-style="+chr(34)+"italic"+chr(34) if italic else ""}>{value}</text>'

def svg(name, width, height, background, body):
    content = f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}">{f'<rect width="{width}" height="{height}" fill="{background}"/>' if background else ""}{body}</svg>'
    (OUT / (name + '.svg')).write_text(content)

def tulip(x, y, scale=1, color=PINK, angle=0):
    return f'<g transform="translate({x} {y}) rotate({angle}) scale({scale})"><path d="M0 0Q8 92 0 200" fill="none" stroke="#68816a" stroke-width="7"/><path d="M0 126C-72 128-63 70-63 70C-17 77-2 102 0 126ZM2 160c69 0 61-60 61-60-42 9-60 30-61 60Z" fill="#68816a"/><path d="M0 30C-61 32-67-17-52-49l29 23L0-57l23 31 29-23C67-17 61 32 0 30Z" fill="{color}"/></g>'

def heart(x, y, size=1, color=RED):
    return f'<path transform="translate({x} {y}) scale({size})" d="M0 10C-28-25-52 5-28 28L0 53l28-25C52 5 28-25 0 10Z" fill="{color}"/>'

def butterfly(x, y, scale=1):
    return f'<g transform="translate({x} {y}) scale({scale})"><path d="M0 0C-110-150-210-80-150 15-240 140-80 160 0 20 80 160 240 140 150 15 210-80 110-150 0 0Z" fill="{PINK}" stroke="{RED}" stroke-width="4"/><path d="M0-5v45m0-45-18-34M0-5l18-34" stroke="{GREEN}" stroke-width="6" fill="none"/><path d="M-25 10q-80-65-112-55m112 70q-60 63-100 58M25 10q80-65 112-55M25 25q60 63 100 58" stroke="{RED}" stroke-width="3" fill="none"/></g>'

def star(x, y, outer=100, inner=45, color=GOLD):
    points = ' '.join(f'{x + (outer if i%2==0 else inner)*cos(-pi/2+i*pi/5):.1f},{y + (outer if i%2==0 else inner)*sin(-pi/2+i*pi/5):.1f}' for i in range(10))
    return f'<polygon points="{points}" fill="{color}"/>'

def border(width, height, color=GREEN):
    return f'<rect x="30" y="30" width="{width-60}" height="{height-60}" rx="8" stroke="{color}" stroke-width="3" fill="none"/>'


SKY, BLUE, NIGHT = '#bdd9e9', '#294c66', '#263d59'

def camera(x, y, scale=1):
    return f'<g transform="translate({x} {y}) scale({scale})"><path d="M-125-70h54l18-30h76l18 30h84q20 0 20 20v130q0 20-20 20h-250q-20 0-20-20V-50q0-20 20-20Z" fill="{SKY}" stroke="{BLUE}" stroke-width="6"/><path d="M-140-15h280v75h-280" fill="{BLUE}"/><circle cy="18" r="69" fill="{PAPER}" stroke="{BLUE}" stroke-width="7"/><circle cy="18" r="51" fill="{BLUE}"/><circle cx="95" cy="-42" r="9" fill="{PAPER}"/>{heart(0,0,.45,PINK)}<path d="M-120-80h33" stroke="{RED}" stroke-width="12" stroke-linecap="round"/></g>'

body = text(450,130,'Para mi gordita',64,RED,True)
body += '<path d="m210 520 240 370 240-370-240 115Z" fill="#9bbdd2"/><path d="m210 520 240 370V635Z" fill="#c6e2ef"/>'
for x,y,scale,color,angle in [(285,380,1.2,RED,-18),(370,325,1.3,PINK,-8),(465,300,1.4,RED,3),(560,350,1.2,PINK,15),(335,460,1.1,PINK,-20),(460,430,1.3,'#bd757c',0),(580,450,1.1,RED,20)]:
    body += tulip(x,y,scale,color,angle)
body += f'<path d="M418 737q-94-83-93-10 2 42 119 22m38-12q94-83 93-10-2 42-119 22m-12-4-30 80m42-80 30 80" stroke="{RED}" stroke-width="8" fill="none"/>'
body += text(450,947,'De tu gordito. Muak.',33,RED,True)
svg('ramito',900,1000,PAPER,body)

body = text(540,775,'amorcito',126,BLUE,True)+heart(540,905,.8,RED)
for x,y,sc,c,a in [(85,1430,1.8,PINK,-15),(310,1500,2.1,PAPER,-5),(570,1390,2.4,PINK,7),(835,1510,2,PAPER,15),(1050,1440,1.8,PINK,20)]: body += tulip(x,y,sc,c,a)
svg('fondo-flores',1080,1920,SKY,body)

body = border(1200,900,BLUE)+text(600,160,'Se certifica que',40,BLUE,True)
body += text(600,290,'mi gordita es',72,BLUE)+text(600,445,'MUY PRO',135,RED)
body += text(600,545,'Demasiado pro, amor.',44,BLUE,True)
body += star(600,675,68,32,GOLD)+text(600,834,'Firmado: tu gordito.',35,BLUE,True)
svg('diploma',1200,900,PAPER,body)

body = text(450,155,'Mi gordita',75,BLUE,True)+text(450,235,'y su camarita',58,BLUE)
body += camera(450,560,2.05)+text(450,915,'La fotógrafa es muy pro.',39,BLUE,True)
svg('camarita',900,1000,PAPER,body)

body = border(1200,750,RED)+text(600,360,'Muak',210,RED,True)
body += heart(970,220,.65,RED)+text(600,520,'Otro besito de tu gordito.',46,RED)+text(600,640,'Te amo mucho, mi vida.',33,RED,True)
svg('bolsillo',1200,750,PINK,body)

random.seed(28)
body = ''
for i in range(75):
    x,y=random.randint(50,1030),random.randint(90,1810)
    if 640<y<1150: continue
    body += f'<circle cx="{x}" cy="{y}" r="{random.randint(2,5)}" fill="{PAPER}" opacity=".7"/>'
body += f'<path d="M790 340a110 110 0 1 1-135-160 125 125 0 0 0 135 160Z" fill="{GOLD}"/>'
body += text(540,900,'mi vida',165,PAPER,True)+text(540,1040,'te amo mucho',40,SKY)
body += star(220,1270,50,20,PINK)+star(840,1480,40,17,GOLD)
svg('cielo',1080,1920,NIGHT,body)

body = text(450,145,'Para mi vida',64,BLUE,True)
body += f'<path d="M450 250v-65m-15 0h30" stroke="{BLUE}" stroke-width="7"/>'+star(450,505,280,132,GOLD)
body += text(450,520,'te amo',68,RED,True)+text(450,590,'muchoooo',35,RED)
body += text(450,875,'De tu gordito. Muak.',35,BLUE,True)
svg('estrella',900,1000,SKY,body)

# Six standalone stickers. No background rectangle: exported PNGs stay transparent.
for slug,label,color,ink,size,angle in [('pro','muy pro',SKY,BLUE,83,-7),('muak','Muak',PINK,RED,125,8),('si','siamorcito',PAPER,RED,65,-5),('somos','somos esos',GOLD,BLUE,63,5)]:
    body = f'<g transform="rotate({angle} 300 300)"><rect x="35" y="130" width="530" height="320" rx="90" fill="{color}" stroke="{PAPER}" stroke-width="17"/>'
    body += text(300,327,label,size,ink,True)+heart(300,365,.42,ink)+'</g>'
    svg('sticker-'+slug,600,600,None,body)
svg('sticker-camara',600,600,None,camera(300,280,1.6)+text(300,518,'muy pro',48,BLUE,True))
svg('sticker-amor',600,600,None,heart(300,125,4.6,SKY)+text(300,304,'mi amor',70,BLUE,True))
print('Regalos y seis stickers individuales listos.')
