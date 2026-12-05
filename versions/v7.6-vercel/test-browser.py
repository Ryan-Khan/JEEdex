from playwright.sync_api import sync_playwright
from pathlib import Path
import json,base64
html=(Path(__file__).resolve().parent.parent/'JEE-Focus-v7.6.html').read_text()
png=base64.b64decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jR1sAAAAASUVORK5CYII=')
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [320,390,768,1440]:
  page=b.new_page(viewport={'width':w,'height':900},reduced_motion='reduce'); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.route('https://raw.githubusercontent.com/**',lambda r:r.fulfill(body=png,content_type='image/png'))
  page.set_content('''<script>const st=new Map();Object.defineProperty(window,'localStorage',{value:{getItem:k=>st.get(k)??null,setItem:(k,v)=>st.set(k,v)}});window.prompts=0;window.Notification=class{static requestPermission(){window.prompts++;return Promise.resolve('granted')}};localStorage.setItem('jee-focus-v1',JSON.stringify({done:{},logs:[{subject:'Physics',seconds:43200,date:Date.now()}],pokemonRevealed:true,pokemonStarter:1}));</script>'''+html)
  page.wait_for_selector('.year-story');assert page.locator('.year-overlay').count()==0;assert page.locator('.partner-dock').is_hidden();assert page.locator('.year-story').bounding_box()['y']>900;assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),(w,'year overflow')
  page.get_by_role('button',name='Next year').click();assert page.locator('.year-selected').inner_text()=='2028'
  page.get_by_role('button',name='Confirm January 2028').click();page.wait_for_selector('.preference-banner:not([hidden])');page.get_by_role('button',name='Save & enable alerts').click();assert page.evaluate('prompts')==0
  page.wait_for_selector('.lottery-burst',timeout=8000)
  assert page.evaluate('JSON.parse(localStorage.getItem("jee-focus-v1")).pokemonCollection.length===1');assert page.evaluate('JSON.parse(localStorage.getItem("jee-focus-v1")).pokemonSurprises.length===0')
  page.get_by_role('button',name='Continue studying',exact=True).click();page.wait_for_selector('.poke-dialog',state='hidden');assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),(w,'dashboard overflow')
  assert page.locator('.account-exam').count()==0
  def xp_spacing():
   caption=page.locator('.poke-xp-caption').bounding_box(); action=page.locator('.poke-xp-actions button').bounding_box(); assert action['y']>=caption['y']+caption['height']+10,(w,caption,action)
  xp_spacing()
  page.locator('a[href="#rewards"]').click();page.wait_for_selector('.shop-item');xp_spacing();assert page.locator('.shop-item').count()==8;assert page.locator('.lottery-card').count()==0
  page.get_by_role('button',name='Collect crystal').first.click();assert page.evaluate('JSON.parse(localStorage.getItem("jee-focus-v1")).crystals.fire===1')
  page.locator('a[href="#account"]').click();page.wait_for_selector('.account-exam');assert page.locator('.account-exam').count()==1;page.get_by_role('button',name='Change year',exact=True).click();page.get_by_role('button',name='Next year').click();page.get_by_role('button',name='Confirm January 2029').click();assert page.locator('.account-page').count()==1;assert page.locator('.exam-selects strong').inner_text()=='2029';page.locator('.handheld-secret summary').click();
  keys=[x.bounding_box() for x in page.locator('.handheld-controls button').all()];assert len(keys)==3;assert keys[1]['y']+keys[1]['height']<=keys[0]['y'] and abs(keys[0]['y']-keys[2]['y'])<1 and keys[0]['x']<keys[1]['x']<keys[2]['x'],(w,keys)
  shell=page.locator('.handheld-shell').bounding_box();assert all(k['x']>=shell['x'] and k['x']+k['width']<=shell['x']+shell['width'] for k in keys),(w,keys,shell)
  assert page.locator('.handheld-pill').count()==0;assert 'assigned from your member ID' not in page.locator('body').inner_text();assert page.evaluate('document.querySelector(".poke-pet").getBoundingClientRect().right+15 <= document.querySelector(".partner-dock").getBoundingClientRect().left');assert page.locator('.notice-card').count()==0
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),(w,'account overflow')
  page.locator('a[href="#class11"]').click();page.locator('.chapter-head').first.click();page.locator('.chapter.open input[type=checkbox]').first.check();assert float(page.locator('[data-score]').first.get_attribute('data-score'))>0
  page.locator('a[href="#session"]').click();page.get_by_role('button',name='Start focus',exact=True).click();assert page.locator('.poke-pet').get_attribute('data-state')=='sleep';page.get_by_role('button',name='Pause',exact=True).click();page.get_by_role('button',name='Save & finish',exact=True).click();assert not errors,(w,errors);print(w,'passed',flush=True);page.close()
 # Mew: seed 99h59m then a completed 1min timer; automatic award and reveal
 page=b.new_page(viewport={'width':390,'height':844},reduced_motion='reduce');errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.route('https://raw.githubusercontent.com/**',lambda r:r.fulfill(body=png,content_type='image/png'))
 page.set_content('''<script>const st=new Map();Object.defineProperty(window,'localStorage',{value:{getItem:k=>st.get(k)??null,setItem:(k,v)=>st.set(k,v)}});localStorage.setItem('jee-focus-preferences-v1',JSON.stringify({seen:true,motion:false}));localStorage.setItem('jee-focus-v1',JSON.stringify({done:{},logs:[{subject:'Physics',seconds:359940,date:Date.now()}],pokemonRevealed:true,pokemonStarter:1,examYear:2027,pokemonCollection:[4,7,172,133,37,58,63,92],timer:{subject:'Physics',total:60,remaining:0,running:false}}));</script>'''+html)
 page.get_by_role('button',name='Enter study space →',exact=True).first.click();page.locator('a[href="#session"]').click();page.get_by_role('button',name='Save & finish',exact=True).click();page.wait_for_selector('.lottery-burst',timeout=8000);assert page.locator('.poke-panel h2').inner_text()=='Mew';assert page.evaluate('JSON.parse(localStorage.getItem("jee-focus-v1")).pokemonCollection.filter(x=>x===151).length===1');assert not errors,errors; print('100-hour Mew browser test passed');b.close()
