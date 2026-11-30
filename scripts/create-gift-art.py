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
    content = f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}"><rect width="{width}" height="{height}" fill="{background}"/>{body}</svg>'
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

body = text(450, 140, 'Un ramito para Lu.', 66, RED)
body += '<path d="m210 520 240 370 240-370-240 115Z" fill="#dfd3b9"/><path d="m210 520 240 370V635Z" fill="#eee1c7"/>'
for x,y,scale,color,angle in [(285,380,1.2,RED,-18),(370,325,1.3,PINK,-8),(465,300,1.4,RED,3),(560,350,1.2,PINK,15),(335,460,1.1,PINK,-20),(460,430,1.3,'#bd757c',0),(580,450,1.1,RED,20)]:
    body += tulip(x,y,scale,color,angle)
body += f'<path d="M418 737q-94-83-93-10 2 42 119 22m38-12q94-83 93-10-2 42-119 22m-12-4-30 80m42-80 30 80" stroke="{RED}" stroke-width="8" fill="none"/>'
body += text(450, 940, 'De Guillermo, con cariño.', 32, RED, True)
svg('ramito',900,1000,PAPER,body)

body = text(540, 680, 'Lu', 190, PAPER, True)+text(540, 770, 'un poquito de calma y flores para ti', 34, PAPER)
for x,y,s,c,a in [(135,1240,1.8,PINK,-15),(340,1320,2.1,GOLD,-5),(590,1200,2.4,PINK,7),(865,1330,2,GOLD,15),(1050,1230,1.8,PINK,20)]: body += tulip(x,y,s,c,a)
body += heart(530,930,.6,PINK)
svg('fondo-flores',1080,1920,GREEN,body)

body = border(1200,800)+text(600,180,'Para ti, Lu.',70,RED,True)
body += text(600,335,'Me gusta tenerte',68)+text(600,420,'en mi vida.',68)
body += text(600,505,'Y quería que pudieras guardar estas palabras.',30)+text(600,690,'Con cariño, Guillermo.',36,RED,True)
body += tulip(120,430,.8,PINK,-15)+tulip(1080,430,.8,PINK,15)
svg('postal',1200,800,PAPER,body)

body = border(1200,850,RED)+text(600,150,'Diploma oficial',74,RED)+text(600,240,'a mi persona favorita',42)
body += text(600,440,'Lu',150,RED,True)+text(600,535,'Otorgado por Guillermo',38)+text(600,600,'Porque sí. Porque te quiero.',34,GREEN,True)
body += heart(600,670,.8,RED)
svg('diploma',1200,850,PAPER,body)

body = text(450,160,'Una mariposa para ti.',58,PAPER)+butterfly(450,470,1.6)
body += text(450,820,'Para alegrarte un rincón del día.',32,PAPER,True)+text(450,910,'Para Lu, de Guillermo.',28,PAPER)
svg('mariposa',900,1000,GREEN,body)

body = border(1200,750,RED)+heart(600,125,1,RED)
body += text(600,335,'Me gusta tenerte',76,RED)+text(600,430,'en mi vida, Lu.',76,RED,True)+text(600,610,'Una frase sencilla. Y muy en serio.',32,RED)
svg('bolsillo',1200,750,PINK,body)

body = text(600,155,'Un jardín para Lu.',78,RED)+text(600,230,'Un poquito de color, solo para ti.',32,GREEN,True)
body += f'<path d="M0 790Q250 690 580 780t620-15v135H0Z" fill="{GREEN}"/>'
for i in range(8): body += tulip(80+i*150,520+(i%3)*25,1.1,[RED,PINK,'#c0a960'][i%3],(i-4)*4)
svg('jardin',1200,900,PAPER,body)

random.seed(28)
body = ''
for i in range(75):
    x,y=random.randint(50,1030),random.randint(90,1810)
    if 600<y<1050: continue
    body += f'<circle cx="{x}" cy="{y}" r="{random.randint(2,5)}" fill="{PAPER}" opacity=".7"/>'
body += f'<path d="M790 290a110 110 0 1 1-135-160 125 125 0 0 0 135 160Z" fill="{GOLD}"/>'
body += text(540,820,'Lu',190,PAPER,True)+text(540,920,'una noche tranquila para ti',40,PAPER)
body += star(220,1160,50,20,PINK)+star(840,1380,40,17,GOLD)
svg('cielo',1080,1920,GREEN,body)

body = text(500,110,'Pequeños detalles para Lu',49,RED)
body += tulip(265,290,1.05,PINK,-8)+heart(735,325,1.8,RED)
body += f'<g transform="translate(150 610) rotate(-7 100 60)"><rect width="220" height="140" fill="{GOLD}" stroke="{GREEN}" stroke-width="4"/><path d="m0 0 110 90L220 0m-220 140 78-78m142 78-78-78" fill="none" stroke="{GREEN}" stroke-width="4"/>{heart(110,50,.6,RED)}</g>'
body += butterfly(735,670,.8)+star(265,1000,95,45,GOLD)
body += f'<g transform="translate(735 1000)" stroke="{RED}" stroke-width="8" fill="none"><path d="M0 0C-140-140-180 30 0 0 140-140 180 30 0 0Zm-7 7-55 90M7 7l55 90"/></g>'
svg('stickers',1000,1200,PAPER,body)

body = text(450,140,'Tu estrella de Navidad',57,RED)
body += f'<path d="M450 250v-65m-15 0h30" stroke="{GREEN}" stroke-width="7"/>'+star(450,505,280,132,GOLD)
body += text(450,535,'Lu',90,RED,True)+text(450,875,'De Guillermo, para su Lu.',33,RED)
svg('estrella',900,1000,PAPER,body)
print(f'{len(list(OUT.glob("*.svg")))} ilustraciones listas.')
