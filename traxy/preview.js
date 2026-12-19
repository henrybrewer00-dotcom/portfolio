const find=(name)=>document.querySelector('[data-name="'+name+'"]')
const all=(selector)=>[...document.querySelectorAll(selector)]
const pages={Home:'/traxy/',Pricing:'/traxy/pricing/','Get started':'https://app.traxy.ai/signup'}
const links={...pages,Features:'/#features',Product:'/#features','How it works':'/#features',Signals:'/#features',Customers:'/#stories','Case studies':'/#stories',Reviews:'/#reviews',FAQ:'/#faq','Log in':'https://app.traxy.ai/',Docs:'https://docs.traxy.ai/', 'Book a demo':'https://calendly.com/d/cvj3-p2p-cpv/traxy-demo', 'Talk to us':'https://traxy.ai/contact',Agencies:'/agency','Agency partners':'/agency','Affiliate program':'/affiliates','MCP access':'/linkedin-mcp','About traxy':'/about',Privacy:'/privacy-policy',Terms:'/terms-of-service',Superfiliate:'/case-studies/superfiliate'}
for(const [name,id] of Object.entries({'Warmest leads':'features',Proof:'stories',Testimonials:'reviews',FAQ:'faq'})){
 const section=find(name);if(section)section.id=id
}
function action(el,fn){
 if(!el)return
 el.style.cursor='pointer'
 if(!el.matches('button,a[href]')){
 el.tabIndex=0;if(!el.hasAttribute('role'))el.setAttribute('role','button')
 el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click()}})
 }
 el.addEventListener('click',fn)
}
for(const el of all('a,[data-navigate],[data-name="Talk to us"],.soft,.btn-soft')){
 const label=el.dataset.navigate||el.textContent.trim()
 if(!label||el.matches('[href^="https"]'))continue
 let url=links[label]||'/'+label.toLowerCase().replaceAll(' ','-')
 if(!Object.values(pages).includes(url)&&url.startsWith('/')&&!url.startsWith('/#'))url='https://traxy.ai'+url
 if(find('Buyer signals')){
  if(url.startsWith('/#'))url=url.slice(1)
  if(label==='Resources')url='https://traxy.ai/guides'

 }
 if(url.startsWith('/#'))url='/traxy'+url
 if(el.tagName==='A')el.href=url
 else if(links[label])action(el,()=>location.assign(url))
}
action(find('Navbar')?.firstElementChild,()=>location.assign(pages.Home))
for(const el of all('.q5 button')){
 el.setAttribute('aria-expanded',el.parentElement.classList.contains('open'))
 el.addEventListener('click',()=>{
 const expand=!el.parentElement.classList.contains('open')
 for(const row of all('.q5')){const open=expand&&row===el.parentElement;row.classList.toggle('open',open);row.querySelector('button').setAttribute('aria-expanded',open)}
 })
}
function billing(yearly){
 find('Billing toggle').classList.toggle('y',yearly)
 for(const el of all('.seg [data-set]')){const selected=el.dataset.set===('yearly='+yearly);el.classList.toggle('on',selected);el.setAttribute('aria-pressed',selected)}
 for(const el of all('[data-when]'))el.style.transform=yearly?'translateY(-40px)':''
 for(const el of all('[data-show]'))el.hidden=yearly!==(el.dataset.show==='yearly')
}
if(find('Billing toggle')){billing(false);for(const el of all('.seg [data-set]')) action(el,()=>billing(el.dataset.set==='yearly=true'))}
function fit(){
 const w=document.documentElement.clientWidth
 document.documentElement.style.setProperty('--ratio',Math.min(w/1440,1))
 document.documentElement.style.setProperty('--clip',Math.min((w-56)/638,1))
 document.documentElement.style.setProperty('--art',Math.min((w-32)/1248,1))
}
fit();addEventListener('resize',fit)
