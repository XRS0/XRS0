(() => {
  'use strict'
  const catalog =
{
 "evd": ["Apps", "Host your own media library and watch together in rooms that keep playback in sync.", "edge video deck evd self-hosted media video library sync playback watch parties rooms go react ffmpeg"],
 "whyexec": ["CLI", "Follow a command through PATH, symlinks and interpreter lines. Spot the copy that hides a working one.", "go cli debugging path shebang symlink terminal linux macos developer-tools"],
 "typewit": ["CLI", "Find mixed types and missing fields in JSON Lines. Extract two synthetic records to illustrate the problem.", "go cli jsonl json-lines ndjson debugging data-quality developer-tools"],
 "gomissing": ["CLI", "Compare two Go builds and see which file names, tags or cgo settings change the selection.", "go golang cli build-tags cross-compilation cgo debugging developer-tools"],
 "jsoncap": ["Go", "Pack a Go iterator into JSON requests that fit a byte budget. Track exactly where to resume an export.", "go golang iterators json batching streaming api"],
 "stillfile": ["Go", "Keep the last valid configuration while a file is being rewritten. Validate the next snapshot before publishing it.", "go golang configuration hot-reload file-watcher config"],
 "wallpick": ["Go", "Resolve missing and repeated local times. Schedule a daily job across daylight saving changes.", "go golang time timezone daylight-saving-time scheduling"],
 "windowfind": ["React", "Search a virtualized React list by word or phrase. Jump to matching rows before they mount.", "react typescript virtualization search react-component accessibility virtual-list"],
 "pastepatch": ["React", "Review a spreadsheet paste cell by cell. Protect data, apply selected edits and undo the change.", "react typescript clipboard spreadsheet tsv data-grid react-component"],
 "errortrail": ["React", "Focus the next invalid field in a React form, even inside a hidden tab or a collapsed section.", "react typescript forms validation accessibility react-component focus-management"],
 "follow-the-click": ["Skills", "Trace a button through its handler, write path and next reload. See when the success message appears.", "agent-skills coding-agents debugging code-review frontend developer-tools"],
 "one-shot-rewind": ["Skills", "Turn a finished conversation into a single prompt for a fresh build, a reusable template or a patch.", "agent-skills coding-agents prompt-engineering prompts developer-tools"],
 "repro-slice": ["Skills", "Reduce a bug report to a small example with synthetic inputs, a control case and a draft issue.", "agent-skills coding-agents debugging bug-report minimal-reproduction developer-tools"]
}

  const github = 'https://github.com/XRS0/'
  const pages = 'https://xrs0.github.io/'
  const groups = [
    { type: 'All', label: 'All', icon: 'grid', heading: 'All projects' },
    { type: 'Apps', label: 'Apps', icon: 'video', heading: 'Applications' },
    { type: 'CLI', label: 'CLI', icon: 'terminal', heading: 'Command line' },
    { type: 'Go', label: 'Go', icon: 'box', heading: 'Go libraries' },
    { type: 'React', label: 'React', icon: 'orbit', heading: 'React components' },
    { type: 'Skills', label: 'Agent skills', icon: 'spark', heading: 'Agent skills' },
  ]
  const detail = {
    evd: ['Edge Video Deck', 'EVD, Edge Video Deck', 'Run a media library on your own server. Open a shared room to watch the same video in sync with other viewers. Built with Go, React and FFmpeg.'],
    whyexec: ["whyexec", "The interpreter trace for three launchers in PATH", "A script can exist and still fail with “No such file or directory.” Follow PATH, symlinks and the shebang to the missing interpreter without running the script."],
    typewit: ["typewit", "A JSON Lines profile of the order subtree with separate missing and null counts", "Scan JSON Lines once to find the first example of each type. Export a pair of synthetic records that preserve the field path and replace the original values."],
    gomissing: ["gomissing", "Four Go files compared under two target configurations", "Compare two Go build configurations in one table. See which file names, build tags and cgo settings change the selection before you start a build."],
    jsoncap: ["jsoncap", "Raising the byte budget packs five cities into two requests, then lets an oversized record through.", "Pack a Go iterator into complete JSON arrays. The byte limit includes commas, brackets and escaping. Each batch carries the input range it covers."],
    stillfile: ["stillfile", "Two reads reject 96 workers and preserve version one. Two valid reads publish eight workers as version two.", "A file can disappear, contain half a JSON document or fail validation during a save. Readers keep the last valid snapshot until the replacement settles."],
    wallpick: ["wallpick", "Berlin has two, zero or one matching instants. Lord Howe repeats half an hour and Apia skips a day.", "Map a local date and clock reading to every matching UTC instant. A scheduler can ask for clarification, skip a gap or choose a specific occurrence."],
    windowfind: ["WindowFind", "WindowFind jumps across 50,000 log entries and narrows retry matches by case and whole words.", "WindowFind searches the strings behind a virtualized list. Your virtualizer scrolls to the result, and the matching text lights up when the row appears."],
    pastepatch: ["PastePatch", "Skip blank cells, exclude C3, apply eight changes, undo the paste and redo it.", "Preview spreadsheet edits in React. Protect cells, skip blanks and choose individual changes before committing the new matrix."],
    errortrail: ["ErrorTrail", "An error summary reveals a ZIP code field and a billing email before the form is saved.", "A React validation summary can lead to a field inside a hidden tab or a collapsed section. ErrorTrail waits for the input to mount, then moves focus to it."],
    'follow-the-click': ["follow-the-click", "Switch between a lost draft, an export job and a theme preference, then copy a trace request.", "Give a coding agent one control and the relevant source. Follow the event handler, the success message, the write and the next page load."],
    'one-shot-rewind': ["one-shot-rewind", "A prompt builder switches from an exact replay to a reusable template and a patch request.", "Turn a finished conversation into one request for a fresh session. Keep final decisions, resolve corrections and name the files the next agent will need."],
    'repro-slice': ["repro-slice", "The builder prepares a comparison for a JSON import, focus timing and locale-specific number parsing.", "Give an agent the symptom and a short code excerpt. Get a reproduction candidate with synthetic inputs, a one-change control and a draft issue for the maintainer."],
  }
  const showcase = [
    'evd', 'whyexec', 'windowfind', 'wallpick', 'one-shot-rewind',
    'pastepatch', 'typewit', 'jsoncap', 'follow-the-click',
    'errortrail', 'gomissing', 'stillfile', 'repro-slice',
  ]
  const projects = showcase.map(id => {
    const [type, description, tags] = catalog[id]
    const [name, alt, overview] = detail[id]
    const group = groups.find(item => item.type === type)
    const version = type === 'Apps' ? '' : type === 'CLI' ? 'v0.3.0' : 'v0.2.0'
    const repo = github + (id === 'evd' ? 'Evd' : id)
    const release = version ? repo + '/releases/tag/' + version : ''
    const demoLabel = { CLI: 'Open report', Skills: 'Build prompt', Go: 'Playground', React: 'Live demo' }[type]
    const demo = ['React', 'CLI', 'Go', 'Skills'].includes(type) ? pages + id + '/' : ''
    const extension = { React: 'gif', Go: 'gif', Skills: 'gif', CLI: 'png', Apps: 'webp' }[type] || 'svg'
    const install = {
      CLI: 'go install github.com/XRS0/' + id + '@' + version,
      Go: 'go get github.com/XRS0/' + id + '@' + version,
      React: 'npm install ' + repo + '/releases/download/' + version + '/xrs0-' + id + '-' + version.slice(1) + '.tgz',
      Skills: 'npx skills add XRS0/' + id + ' --skill ' + id,
    }[type]
    const text = description
    return {
      id, name, alt, text, overview, type, group, version, repo, release, demo, demoLabel, install,
      cover: './assets/' + id + '.webp',
      preview: './assets/' + id + '.' + extension,
      index: [id, name, tags, text, overview, group.heading, group.label].join(' ').toLowerCase(),
    }
  })

  const paths = {
    video: '<rect x="2.5" y="4.5" width="19" height="15" rx="3"/><path d="m10 9 5 3-5 3z"/>',
    panel: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M10 4v16M15 10l-2 2 2 2"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    list: '<path d="M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5"/>',
    terminal: '<rect x="2.5" y="4" width="19" height="16" rx="3"/><path d="m6 9 3.5 3L6 15m6 0h5"/>',
    box: '<path d="m12 2.5 9 5v9l-9 5-9-5v-9l9-5zm0 10 9-5m-9 5-9-5m9 5v9M7.5 5l9 5v3"/>',
    orbit: '<g stroke-width="1.45"><ellipse cx="12" cy="12" rx="10.6" ry="4"/><ellipse cx="12" cy="12" rx="10.6" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10.6" ry="4" transform="rotate(120 12 12)"/></g><circle fill="currentColor" stroke="none" cx="12" cy="12" r="1.9"/>',
    spark: '<path d="M10 3c1.1 7.7 2.1 8.8 8 10-5.9 1.2-6.9 2.3-8 9-1.1-6.7-2.1-7.8-8-9 5.9-1.2 6.9-2.3 8-10ZM19 2v6m-3-3h6"/>',
    search: '<circle cx="10.4" cy="10.4" r="7.2"/><path d="m16 16 5 5"/>',
    close: '<path d="m6 6 12 12M6 18 18 6"/>',
    upRight: '<path d="M6 18 18 6M7 6h11v11"/>',
    back: '<path d="m14.5 6-6 6 6 6"/>',
    next: '<path d="m9.5 6 6 6-6 6"/>',
    copy: '<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M5 16a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2"/>',
    check: '<path d="m4 12 5 5L20 6"/>',
    tag: '<path d="M3 4a1 1 0 0 1 1-1h8l9 9a1.5 1.5 0 0 1 0 2l-7 7a1.5 1.5 0 0 1-2 0l-9-9V4Z"/><circle cx="8" cy="8" r="1"/>',
    play: '<circle cx="12" cy="12" r="9.5"/><path fill="currentColor" stroke="none" d="m10 7.8 6.2 4.2-6.2 4.2Z"/>',
    github: '<path d="M9 21v-3c-3.1 1-4.1-.1-5-2l-1-1m12 6v-3c0-1-.3-1.7-.9-2.1 4-.5 6.4-2 6.4-6.4 0-1.4-.5-2.6-1.5-3.6.1-.9.4-2.2-.3-3.6-1.4 0-3 .8-4 1.5a11 11 0 0 0-5.4 0c-1-.7-2.6-1.5-4-1.5C4.6 3.7 4.9 5 5 5.9a5.2 5.2 0 0 0-1.5 3.6c0 4.4 2.4 5.9 6.4 6.4-.6.4-.9 1.1-.9 2.1"/>',
  }
  function icon(key) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    svg.setAttribute('viewBox', '0 0 24 24')
    svg.setAttribute('aria-hidden', 'true')
    svg.setAttribute('focusable', 'false')
    svg.innerHTML = paths[key]
    return svg
  }
  const byId = id => document.getElementById(id)
  const element = (tag, cls, text) => {
    const node = document.createElement(tag)
    if (cls) node.className = cls
    if (text) node.textContent = text
    return node
  }
  const link = (url, label, symbol, cls = '') => {
    const node = element('a', cls)
    node.href = url
    node.target = '_blank'
    node.rel = 'noopener noreferrer'
    if (symbol) node.append(icon(symbol))
    if (label) node.append(label)
    return node
  }
  const image = (url, alt = '') => {
    const node = document.createElement('img')
    node.src = url
    node.alt = alt
    node.decoding = 'async'
    return node
  }

  const query = byId('query')
  const root = byId('projects')
  const dialog = byId('detail')
  const layoutButtons = Array.from(document.querySelectorAll('[data-layout]'))
  const buttons = new Map()
  let group = 'All'
  let visible = projects
  let selected = null
  let copiedTimer
  let opener = null

  document.querySelectorAll('[data-icon]').forEach(node => node.append(icon(node.dataset.icon)))

  function readPreference(key) {
    try { return localStorage.getItem('xrs0-portfolio-' + key) } catch { return null }
  }
  function savePreference(key, value) {
    try { localStorage.setItem('xrs0-portfolio-' + key, value) } catch { /* Optional on local files. */ }
  }

  for (const section of groups) {
    const count = projects.filter(p => section.type === 'All' || section.type === p.type).length
    const item = element('a', 'category')
    item.href = '#' + section.type.toLowerCase()
    const label = section.type === 'All' ? 'All projects' : section.label
    item.setAttribute('aria-label', label + ' (' + count + ')')
    item.title = label
    item.append(icon(section.icon), element('span', 'wide', label), element('span', 'short', section.label), element('small', '', String(count)))
    item.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      e.preventDefault()
      changeGroup(section.type)
    })
    byId('categories').append(item)
    buttons.set(section.type, item)
  }

  for (const project of projects.filter(p => p.demo).slice(0, 6)) {
    const item = link(project.demo, '', null, 'shortcut')
    item.setAttribute('aria-label', 'Live demo of ' + project.name)
    item.append(icon(project.group.icon), element('span', '', project.name), icon('upRight'))
    byId('demos').append(item)
  }

  function card(project) {
    const article = element('article', 'card surface' + (project.id === 'evd' ? ' featured' : ''))
    const cover = image(project.cover)
    cover.className = 'art'
    cover.width = 900
    cover.height = 300
    const heading = element('h3')
    const open = element('button', 'open-project')
    open.type = 'button'
    open.setAttribute('aria-haspopup', 'dialog')
    open.setAttribute('aria-label', 'View ' + project.name)
    open.dataset.name = project.id
    const kind = element('span', 'kind', project.group.label)
    kind.prepend(icon(project.group.icon))
    open.append(project.name, kind, icon('next'))
    open.addEventListener('click', () => {
      opener = open
      history.pushState({ project: true }, '', '#' + project.id)
      show(project)
    })
    heading.append(open)
    const body = element('div', 'copy')
    body.append(heading, element('p', '', project.text))
    const actions = element('div', 'card-actions')
    const repo = link(project.repo, 'GitHub', 'github')
    repo.setAttribute('aria-label', project.name + ' on GitHub')
    actions.append(repo)
    if (project.demo || project.release) {
      const action = project.demo ? link(project.demo, project.demoLabel, 'play') : link(project.release, 'Release', 'tag')
      action.setAttribute('aria-label', (project.demo ? project.demoLabel + ' · ' : 'Release of ') + project.name)
      actions.append(action)
    }
    article.append(cover, body, actions)
    return article
  }

  function render() {
    const terms = query.value.toLowerCase().trim().split(/\s+/).filter(Boolean)
    visible = projects.filter(p => (group === 'All' || p.type === group) && terms.every(term => p.index.includes(term)))
    for (const [type, node] of buttons) {
      if (group === type) node.setAttribute('aria-current', 'page')
      else node.removeAttribute('aria-current')
    }
    root.replaceChildren()
    if (visible.length) {
      const section = groups.find(g => g.type === group)
      const block = element('section', 'collection')
      const title = element('h2')
      title.id = 'title-' + section.type
      if (group === 'All') title.className = 'sr'
      block.setAttribute('aria-labelledby', title.id)
      title.append(icon(section.icon), section.heading, element('small', '', String(visible.length)))
      const items = element('div', 'items')
      items.append(...visible.map(card))
      block.append(title, items)
      root.append(block)
    }
    byId('clear').hidden = !query.value
    document.querySelector('.search kbd').hidden = Boolean(query.value)
    byId('empty').hidden = visible.length > 0
    byId('status').textContent = visible.length + (visible.length === 1 ? ' project' : ' projects')
  }

  function changeGroup(type) {
    if (type !== group || location.hash !== '#' + type.toLowerCase()) {
      history.pushState(null, '', '#' + type.toLowerCase())
    }
    group = type
    query.value = ''
    render()
    window.scrollTo(0, 0)
  }

  function layout(mode) {
    root.classList.toggle('as-list', mode === 'list')
    layoutButtons.forEach(button => button.setAttribute('aria-pressed', String(mode === button.dataset.layout)))
  }
  function collapse(value) {
    document.body.classList.toggle('compact', value)
    const button = byId('collapse')
    button.setAttribute('aria-expanded', String(!value))
    button.title = (value ? 'Expand' : 'Collapse') + ' navigation'
    button.setAttribute('aria-label', button.title)
  }
  layout(readPreference('layout') === 'list' ? 'list' : 'grid')
  collapse(readPreference('compact') === 'yes')
  byId('collapse').addEventListener('click', () => {
    const value = !document.body.classList.contains('compact')
    collapse(value)
    savePreference('compact', value ? 'yes' : 'no')
  })
  layoutButtons.forEach(button => button.addEventListener('click', () => {
    layout(button.dataset.layout)
    savePreference('layout', button.dataset.layout)
  }))

  query.addEventListener('input', render)
  byId('clear').addEventListener('click', () => {
    query.value = ''
    render()
    query.focus()
  })
  byId('reset').addEventListener('click', () => {
    changeGroup('All')
    query.focus()
  })
  document.querySelector('.identity a').addEventListener('click', event => {
    event.preventDefault()
    changeGroup('All')
  })
  document.querySelector('.skip').addEventListener('click', event => {
    event.preventDefault()
    byId('catalog').focus()
  })

  function show(project) {
    selected = project
    const meta = byId('project-meta')
    meta.replaceChildren(icon(project.group.icon), project.group.label)
    if (project.version) meta.append(element('span', '', project.version))
    byId('project-title').textContent = project.name
    byId('project-description').textContent = project.overview
    const still = project.preview.endsWith('.gif') && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const sample = image(still ? project.cover : project.preview, still ? project.name + ' cover' : project.alt)
    const preview = byId('preview')
    if (project.demo) {
      const launch = link(project.demo)
      launch.setAttribute('aria-label', 'Open ' + project.name + ' live demo')
      launch.append(sample)
      preview.replaceChildren(launch)
    } else preview.replaceChildren(sample)
    document.querySelector('.instruction').hidden = !project.install
    byId('install-label').textContent = { CLI: 'Install with Go', Go: 'Add to your Go module', React: 'Install with npm', Skills: 'Install with the Skills CLI' }[project.type] || ''
    byId('command').textContent = project.install || ''
    clearTimeout(copiedTimer)
    byId('copy').replaceChildren(icon('copy'))
    byId('copy-status').textContent = ''
    const links = byId('links')
    links.replaceChildren(link(project.repo, 'GitHub', 'github', 'action' + (project.demo ? '' : ' primary')))
    if (project.release) links.append(link(project.release, 'Release', 'tag', 'action'))
    if (project.demo) links.append(link(project.demo, project.demoLabel, 'play', 'action primary'))
    byId('next').disabled = byId('previous').disabled = visible.length < 2
    document.title = project.name + ' / XRS0'
    if (!dialog.open) dialog.showModal()
    dialog.scrollTop = 0
  }
  function step(delta) {
    if (!selected || visible.length < 2) return
    const next = visible[(visible.indexOf(selected) + delta + visible.length) % visible.length]
    history.replaceState(history.state, '', '#' + next.id)
    show(next)
  }
  function dismiss() {
    if (!dialog.open) return
    dialog.close()
    byId('preview').replaceChildren()
    const focus = opener?.isConnected ? opener : byId('catalog')
    focus.focus({ preventScroll: true })
    selected = null
    opener = null
    document.title = 'XRS0 / Open source'
  }
  function closeProject() {
    if (history.state?.project) {
      history.back()
    } else {
      history.replaceState(null, '', '#' + group.toLowerCase())
      dismiss()
    }
  }
  byId('previous').addEventListener('click', () => step(-1))
  byId('next').addEventListener('click', () => step(1))
  byId('close').addEventListener('click', closeProject)
  dialog.addEventListener('cancel', e => {
    e.preventDefault()
    closeProject()
  })
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return
    const r = dialog.getBoundingClientRect()
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) closeProject()
  })
  byId('copy').addEventListener('click', async () => {
    const command = byId('command')
    const value = command.textContent
    let copied = false
    try {
      await navigator.clipboard.writeText(value)
      copied = true
    } catch {
      const selection = window.getSelection()
      const range = document.createRange()
      range.selectNodeContents(command)
      selection?.removeAllRanges()
      selection?.addRange(range)
      try { copied = document.execCommand('copy') } catch { /* Keep it selected. */ }
      if (copied) selection?.removeAllRanges()
    }
    if (value !== command.textContent) return
    clearTimeout(copiedTimer)
    byId('copy-status').textContent = copied ? 'Copied' : 'Select and copy the command'
    byId('copy').replaceChildren(icon(copied ? 'check' : 'copy'))
    copiedTimer = setTimeout(() => {
      byId('copy-status').textContent = ''
      byId('copy').replaceChildren(icon('copy'))
    }, 2100)
  })
  document.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.isComposing) return
    if (dialog.open) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault()
        step(e.key === 'ArrowRight' ? 1 : -1)
      }
      return
    }
    if (e.key === '/' && e.target !== query) {
      e.preventDefault()
      query.focus()
      query.select()
    } else if (e.key === 'Escape' && e.target === query) {
      e.preventDefault()
      if (query.value) byId('clear').click()
      else query.blur()
    } else if (e.key === 'Enter' && e.target === query) {
      root.querySelector('.open-project')?.click()
    }
  })
  function route() {
    const id = location.hash.slice(1)
    const project = projects.find(p => p.id === id)
    if (project) {
      if (!visible.includes(project)) {
        group = 'All'
        query.value = ''
        render()
      }
      show(project)
    } else {
      dismiss()
      const target = groups.find(g => g.type.toLowerCase() === id)?.type || 'All'
      if (target !== group) {
        group = target
        query.value = ''
        render()
      }
    }
  }
  render()
  route()
  window.addEventListener('hashchange', route)

  if (matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
    let last = null
    document.addEventListener('pointermove', e => {
      const panel = e.target.closest('.surface')
      if (last !== panel) last?.style.removeProperty('--shine')
      last = panel
      if (!panel) return
      const r = panel.getBoundingClientRect()
      panel.style.setProperty('--shine', 'radial-gradient(155px 108px at ' + (e.clientX - r.left) + 'px ' +
        (e.clientY - r.top) + 'px, #ffffff0f, transparent)')
    })
    document.documentElement.addEventListener('pointerleave', () => last?.style.removeProperty('--shine'))
  }
})()
