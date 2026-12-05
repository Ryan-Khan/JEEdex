from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent.parent
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 for font in ['', '-Typewriter']:
  html=(root/f'JEE-Focus-v7.6{font}.html').read_text()
  for w in [320,390,768,1440]:
   page=b.new_page(viewport={'width':w,'height':850},reduced_motion='reduce'); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
   page.route('https://**/*',lambda r:r.abort());page.set_default_timeout(5000);page.set_content('''<script>const st=new Map();Object.defineProperty(window,'localStorage',{value:{getItem:k=>st.get(k)??null,setItem:(k,v)=>st.set(k,v)}});</script>'''+html)
   assert page.evaluate('getComputedStyle(document.body).backgroundColor')=='rgb(40, 42, 45)'
   assert page.evaluate('getComputedStyle(document.documentElement).backgroundColor')=='rgb(40, 42, 45)'
   page.get_by_role('link',name='Sign in →',exact=True).click();d=page.locator('.auth-dialog');assert d.is_visible();assert d.locator('.auth-google').is_disabled();assert d.locator('.auth-status').is_visible();d.get_by_role('button',name='Continue as guest').click();assert d.is_hidden()
   page.evaluate('''()=>{const old=window.jeeAccount;let info={configured:true,pending:false,user:null,message:''};window.calls=[];window.jeeAccount={...old,info:()=>info,google:async()=>{calls.push(['google']);info.message='Opening Google sign-in…';window.dispatchEvent(new Event('jee-account-status'))},email:async(email,create)=>{calls.push(['email',email,create]);info.message='Check your email for a secure sign-in link.';window.dispatchEvent(new Event('jee-account-status'))}}}''')
   page.get_by_role('link',name='Sign in →',exact=True).click();assert d.is_visible();assert d.locator('.auth-switch').count()==0;assert d.locator('.auth-google').is_enabled();assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
   box=d.bounding_box();assert box['x']>=0 and box['x']+box['width']<=w+1 and box['y']>=0
   if font=='' and w in [390,1440]:page.screenshot(path=str(root/f'jee-v7.6-signin-{w}.png'))
   d.get_by_role('button',name='Continue with Google').click();assert page.evaluate('calls[0][0]')=='google';d.locator('#auth-email').fill('student@example.com');d.get_by_role('button',name='Continue with email').click();assert d.get_by_role('heading',name='Check your inbox').is_visible();assert page.evaluate('JSON.stringify(calls[1])')=='["email","student@example.com",true]';d.get_by_role('button',name='Use another email').click();assert d.locator('#auth-email').is_visible();d.get_by_role('button',name='Continue as guest').click();assert d.is_hidden()
   page.evaluate('location.hash="account"');page.wait_for_selector('.account-page');page.get_by_role('button',name='Sign in or create account').click();assert d.is_visible();page.keyboard.press('Escape');assert d.is_hidden();assert not errors,errors
   print(font or 'standard',w,'charcoal + auth passed',flush=True);page.close()
 b.close()
