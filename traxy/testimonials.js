(() => {
  const root = document.querySelector('.tq-auto')
  if (!root) return
  const rows = [...root.querySelectorAll('.tq-row')]
  const quotes = [...root.querySelectorAll('.tqs')]
  const image = root.querySelector('.tq-img')
  const pause = root.querySelector('#tqp')
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  const positions = [72, 25, 50, 95]
  let current = 0
  let progress

  // One clock keeps the selected quote, portrait, and progress bar in sync.
  root.querySelectorAll('.tqs,.tq-row,.tq-img,.tq-bar i').forEach(el => {
    el.style.setProperty('animation', 'none', 'important')
  })
  function syncPlayback() {
    if (pause.checked || document.hidden) progress.pause()
    else progress.play()
  }
  function show(index) {
    progress?.cancel()
    current = index
    image.style.objectPosition = '50% ' + positions[index] + '%'
    rows.forEach((row, i) => {
      const active = i === index
      row.setAttribute('aria-pressed', String(active))
      row.style.background = active ? '#f4f4f4' : ''
      const quote = quotes[i]
      quote.setAttribute('aria-hidden', String(!active))
      quote.style.opacity = active ? '1' : '0'
      quote.style.transform = active ? 'none' : 'translateY(10px)'
    })
    progress = rows[index].querySelector('.tq-bar i').animate(
      [{transform:'scaleX(0)'}, {transform:'scaleX(1)'}],
      {duration:7000, fill:'forwards'}
    )
    progress.onfinish = event => {
      if (event.target === progress) show((current + 1) % rows.length)
    }
    syncPlayback()
  }
  rows.forEach((row, i) => {
    row.tabIndex = 0
    row.style.cursor = 'pointer'
    row.setAttribute('role', 'button')
    row.setAttribute('aria-label', 'Show testimonial from ' + row.querySelector('img').alt)
    row.addEventListener('click', () => show(i))
    row.addEventListener('keydown', event => {
      const targets = {
        Enter:i, ' ':i, ArrowLeft:i-1, ArrowRight:i+1,
        ArrowUp:i-1, ArrowDown:i+1, Home:0, End:rows.length-1
      }
      if (!Object.hasOwn(targets, event.key)) return
      event.preventDefault()
      const next = (targets[event.key] + rows.length) % rows.length
      rows[next].focus()
      show(next)
    })
  })
  pause.addEventListener('change', syncPlayback)
  document.addEventListener('visibilitychange', syncPlayback)
  if (reducedMotion.matches) {
    pause.checked = true
    for (const el of [image, ...quotes]) el.style.transition = 'none'
  }
  show(0)
})()
