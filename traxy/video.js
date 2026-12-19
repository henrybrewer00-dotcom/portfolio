;(() => {
  const story = document.querySelector('[data-name="Case"]')
  if (!story) return
  const video = story.querySelector('.vc-cover')
  const cover = video.querySelector('[data-name="Cover"]')
  const link = cover.querySelector('a')
  const close = story.querySelector('.cs-x')
  const quote = story.querySelector('[data-name="Quote"]')
  const rules = [story, ...story.querySelectorAll('[data-when]')].map(node => ({
    node, base: node.style.cssText, expanded: JSON.parse(node.dataset.when).play
  }))
  let player
  video.append(link)
  link.hidden = true
  link.rel = 'noopener noreferrer'
  Object.assign(link.style, {top:'16px',right:'80px',bottom:'auto'})
  function control(node, label, handler) {
    node.tabIndex = 0
    node.setAttribute('role','button')
    node.setAttribute('aria-label',label)
    node.addEventListener('click',handler)
    node.addEventListener('keydown',event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        handler()
      }
    })
  }
  function expand(open) {
    for (const {node,base,expanded} of rules)
      node.style.cssText = open ? base + ';' + expanded : base
    link.hidden = !open
    close.tabIndex = open ? 0 : -1
    close.setAttribute('aria-hidden',String(!open))
    cover.style.pointerEvents = open ? 'none' : 'auto'
    cover.tabIndex = open ? -1 : 0
    cover.querySelector('.vc-btn').hidden = open
    quote.inert = open
    cover.setAttribute('aria-expanded',String(open))
  }
  function play() {
    if (player) return
    expand(true)
    story.scrollIntoView({block:"center",behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"instant":"smooth"})
    player = document.createElement('iframe')
    player.title = 'Andy Cloyd on Superfiliate and traxy'
    player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'
    player.allowFullscreen = true
    player.referrerPolicy = 'strict-origin-when-cross-origin'
    player.style.cssText = 'position:absolute;inset:72px 0 0;width:100%;height:calc(100% - 72px);border:none'
    player.src = 'https://www.youtube-nocookie.com/embed/' + new URL(link.href).searchParams.get('v') + '?autoplay=1&playsinline=1'
    player.style.opacity = '0'
    player.style.transition = 'opacity .3s .55s'
    video.append(player)
    player.getBoundingClientRect()
    player.style.opacity = '1'
    close.focus({preventScroll:true})
  }
  function stop() {
    if (!player) return
    player.remove()
    player = null
    expand(false)
    cover.focus({preventScroll:true})
  }
  control(cover,'Play Andy’s story',play)
  control(close,'Close video',stop)
  expand(false)
  document.addEventListener('keydown',event => { if (event.key === 'Escape') stop() })
})()
