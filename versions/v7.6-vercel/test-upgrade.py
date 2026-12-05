from playwright.sync_api import sync_playwright
from pathlib import Path
from io import BytesIO
from PIL import Image, ImageDraw
import json,time
ROOT=Path(__file__).resolve().parent.parent
html=(ROOT/'JEE-Focus-v7.6.html').read_text(); typewriter=(ROOT/'JEE-Focus-v7.6-Typewriter.html').read_text()
# Synthetic two-frame fixture exercises the actual sprite-sheet parser without relying on network.
im=Image.new('RGBA',(64,256));d=ImageDraw.Draw(im)
for y in range(0,256,32):
 for x in [0,32]: d.rectangle((x+7,y+8,x+23,y+23),fill=(120,180,110,255))
buf=BytesIO();im.save(buf,format='PNG');png=buf.getvalue()
xml='<AnimData><Anims>'+''.join(f'<Anim><Name>{kind}</Name><FrameWidth>32</FrameWidth><FrameHeight>32</FrameHeight><Durations><Duration>8</Duration><Duration>12</Duration></Durations></Anim>' for kind in ['Walk','Sleep','Idle'])+'</Anims></AnimData>'
now=int(time.time()*1000); seed={'done':{},'logs':[{'subject':'Physics','seconds':7200,'date':now-86400000*i} for i in [1,2,3]],'pokemonRevealed':True,'pokemonStarter':1,'pokemonEvolutionStage':0,'examYear':2027}
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage']);page=browser.new_page(viewport={'width':1200,'height':800});errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 def mock(r):
  if r.request.url.endswith('.xml'):r.fulfill(body=xml,content_type='application/xml',headers={'Access-Control-Allow-Origin':'*'})
  elif r.request.url.endswith('.ogg'):r.fulfill(status=404)
  else:r.fulfill(body=png,content_type='image/png',headers={'Access-Control-Allow-Origin':'*'})
 page.route('https://raw.githubusercontent.com/**',mock)
 page.set_content('''<script>const st=new Map();Object.defineProperty(window,'localStorage',{value:{getItem:k=>st.get(k)??null,setItem:(k,v)=>st.set(k,v)}});localStorage.setItem('jee-focus-preferences-v1',JSON.stringify({seen:true,motion:true}));localStorage.setItem('jee-focus-v1',JSON.stringify('''+json.dumps(seed)+'''));</script>'''+html)
 page.wait_for_selector('.story-panel');target=page.locator('.story-panel').first
 # Disable smooth scrolling only in the test harness; keep CSS reveal animations enabled.
 page.add_style_tag(content='html {scroll-behavior:auto!important}')
 page.evaluate('scrollTo(0,document.documentElement.scrollHeight)');page.wait_for_function('document.querySelector(".story-panel").classList.contains("scroll-wait")');page.evaluate('scrollTo(0,0)');page.wait_for_timeout(200);target.scroll_into_view_if_needed();page.wait_for_function('document.querySelector(".story-panel").classList.contains("scroll-show")');page.wait_for_timeout(800)
 page.evaluate('scrollTo(0,document.documentElement.scrollHeight)');page.wait_for_function('document.querySelector(".story-panel").classList.contains("scroll-above") && document.querySelector(".story-panel").classList.contains("scroll-wait")');target.scroll_into_view_if_needed();page.wait_for_function('document.querySelector(".story-panel").classList.contains("scroll-show")');assert target.evaluate('(el)=>getComputedStyle(el).animationName')=='scroll-return-up';page.wait_for_timeout(800);assert target.evaluate('(el)=>+getComputedStyle(el).opacity')==1
 print('Scroll down/up replay passed',flush=True)
 page.evaluate('location.hash="home"');page.wait_for_selector('.dashboard-page');page.wait_for_function('document.querySelector(".poke-pet").classList.contains("has-sheet")');assert page.locator('.poke-frames').evaluate('(e)=>e.style.backgroundImage.includes("Sleep-Anim.png")');assert page.locator('.cat-sound').inner_text()=='Sound on';page.locator('.poke-pet').click();page.wait_for_function('document.querySelector(".poke-pet").dataset.state==="flee"');page.wait_for_function('document.querySelector(".poke-frames").style.backgroundImage.includes("Walk-Anim.png") && !document.querySelector(".poke-frames").hidden');page.wait_for_function('document.querySelector(".poke-pet").dataset.state==="sleep"');print('Species walk/sleep sprite-sheet fixture passed',flush=True)
 page.locator('.cat-control').click();page.get_by_role('button',name='Evolve Bulbasaur →').click();page.wait_for_selector('.evolution-old');assert page.locator('.evolution-old').evaluate('(e)=>getComputedStyle(e).animationName')=='evo-old';page.wait_for_selector('.evolution-result');assert page.evaluate('JSON.parse(localStorage.getItem("jee-focus-v1")).pokemonEvolutionStage')==1;page.get_by_role('button',name='Continue',exact=True).click();assert page.locator('.poke-panel h2').inner_text()=='Ivysaur';assert page.locator('.evolution-action').count()==0;assert not errors,errors;print('Evolution animation and saved stage passed',flush=True)
 page.close()
 for width in [320,390,768,1440]:
  page=browser.new_page(viewport={'width':width,'height':900},reduced_motion='reduce');page.route('https://raw.githubusercontent.com/**',mock);errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_content('''<script>const st=new Map();Object.defineProperty(window,'localStorage',{value:{getItem:k=>st.get(k)??null,setItem:(k,v)=>st.set(k,v)}});localStorage.setItem('jee-focus-preferences-v1',JSON.stringify({seen:true,motion:false}));localStorage.setItem('jee-focus-v1',JSON.stringify('''+json.dumps(seed)+'''));</script>'''+typewriter);page.wait_for_selector('.welcome-page');assert page.evaluate('document.documentElement.dataset.font')=='typewriter';assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1');page.evaluate('location.hash="home"');page.wait_for_selector('.dashboard-page');assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1');page.evaluate('location.hash="account"');page.wait_for_selector('.account-page');assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1');assert not errors,errors;print('Typewriter width',width,'passed',flush=True);page.close()
 browser.close()
