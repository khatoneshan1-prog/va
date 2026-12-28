// Append to main.js only in the test bundle. No production code imports this file.
window.escapeTest = (base, hz) => {
  const dining = base === 'dining'
  const setup = dining ? ['dining', 5.05, 0, 4.27] : ['salon', -7.83, 0, 7]
  const other = dining ? ['salon', -7.83, 0, 7] : ['dining', 5.05, 0, 4.27]
  const path = dining
    ? [
        [5.1, 5.48],
        [2.83, 5.47],
        [0, 6.91],
        [0, 24.3],
      ]
    : [
        [-5.62, 6.92],
        [-5.62, 5.52],
        [-2.83, 5.46],
        [0, 6.95],
        [0, 24.3],
      ]
  const stages = []
  const dt = 1 / hz
  function check(condition, message) {
    if (!condition)
      throw Error(
        message +
          ' ' +
          JSON.stringify({
            base,
            hz,
            mode,
            stage: state.stage,
            p,
            target: current?.id,
            hunter: ai.state,
          }),
      )
  }
  function stage(n) {
    check(state.stage === n && read('game')?.stage === n, 'Expected checkpoint ' + n)
    if (stages[stages.length - 1] !== n) stages.push(n)
  }
  function key(code, down) {
    window.dispatchEvent(new KeyboardEvent(down ? 'keydown' : 'keyup', { code }))
  }
  function pressKey(code) {
    key(code, true)
    key(code, false)
  }
  function button(index = 1) {
    check(mode === 'panel', 'Dialog missing')
    const buttons = $('panel').querySelectorAll('button')
    check(!!buttons[index - 1], 'Dialog option missing')
    buttons[index - 1].click()
  }
  // Place the camera for an interaction, then let the game's aim and line-of-sight checks decide.
  function aim(id, x, y, z, item) {
    check(mode === 'play', 'Expected player control')
    const candidates = world.items.filter((a) => a.id === id && (!item || a.item === item))
    const distance = (a) => Math.hypot(a.x - x, a.y - y - 1.6, a.z - z)
    const a = candidates.sort((a, b) => distance(a) - distance(b))[0]
    check(a && !world.layout.hit(x, z, y), 'Invalid approach to ' + id)
    Object.assign(p, {
      x,
      y,
      z,
      yaw: Math.atan2(a.x - x, z - a.z),
      pitch: Math.atan2(a.y - y - 1.6, Math.hypot(a.x - x, a.z - z)),
    })
    eye = 1.6
    play(0.01)
    check(
      current === a || (id === 'entry' && state.stage === 6 && current?.id === 'friend'),
      'Cannot target ' + id,
    )
  }
  function act(...args) {
    aim(...args)
    pressKey('KeyE')
    if (args[0] === 'drawer') {
      const before = state.stage
      const target = current
      pressKey('KeyE')
      check(state.stage === before, 'Accidental double tap')
      for (let i = 0; i < hz * 0.56; i++) {
        time += dt
        play(dt)
      }
      check(
        current === target && target.pickup.visible && canTake(target, before),
        'Drawer unreachable',
      )
      pressKey('KeyE')
      check(!target.pickup.visible, 'Loose item remained')
    }
  }
  function captureSubject(...args) {
    aim(...args)
    pressKey('KeyR')
    check(film, 'Camera did not start')
    for (let i = 0; i < 20 && film && mode === 'play'; i++) record(0.09)
    button()
  }
  const draw = world.draw
  let seconds = 0
  try {
    world.draw = () => {}
    stage(0)
    act('gate', 0, 0, 22.5)
    stage(1)
    act('entry', 0, 0, 10.5)
    stage(2)
    check(
      line === 'chat0' && subtitleQueue.map((q) => q[0]).join(',') === 'gateReply,gateEnd,chat1',
      'The entry interrupted a manual conversation',
    )
    // Finish the entry swing while still at the front step. A real walk to
    // the kitchen takes longer than this, even when sprinting.
    for (let i = 0; i < hz; i++) {
      time += dt
      play(dt)
    }
    clearExchange()
    act('drawer', 7.45, 0, -3.39, 'fuse')
    stage(3)
    act('breaker', 2.5, -3.6, -7.2)
    stage(4)
    act('press', -7.61, 0, -5.35)
    button()
    clearExchange()
    const guide = { ...p }
    Object.assign(p, { x: 0, y: 0, z: 7.22, yaw: Math.PI / 2, pitch: -0.11 })
    position(world.friend, 1.45, 0, 7.22, -Math.PI / 2)
    play(0.012)
    check(current?.id === 'friend', 'Conversation unavailable')
    pressKey('KeyE')
    check(
      line === 'paperAsk' &&
        subtitleQueue.map((q) => q[0]).join(',') === 'paperAnswer,paperPromise',
      'Newspaper exchange',
    )
    for (let j = 0; j < 3; j++) {
      play(0.014)
      const text = $('speech').textContent
      check(text.length > 4, 'Missing dialogue')
      if ($('speech').dataset.ready !== 'true') $('sub').click()
      check(
        $('speech').dataset.ready === 'true' && $('speech').textContent === text,
        'Reveal advanced past the line',
      )
      $('sub').click()
    }
    play(0.01)
    check($('sub').hidden, 'Dialogue stuck')
    Object.assign(p, guide)
    act('cabinet', 7.51, 0, 0.2)
    button()
    check(
      ['press', 'rule'].every((id) => read('game').notes.includes(id)),
      'Optional notes missing',
    )
    act(...setup)
    stage(5)
    check(read('game').base === base, 'Wrong filming location saved')
    captureSubject('portrait', -1.35, 0, -4.45)
    stage(6)
    act('entry', 0, 0, 7.3)
    check(mode === 'parting', 'Departure did not start')
    $('skip').click()
    stage(7)
    act('drawer', -6.07, 3.6, 4.15, 'key')
    button()
    stage(8)
    act('attic', 1.35, 3.6, 5.65)
    stage(9)
    captureSubject('plate', 0, 7.2, -6.27)
    stage(10)
    const vault = ['vault', 0, -3.6, 3.6]
    act(...vault)
    for (const i of [3, 3, 3]) button(i)
    stage(10)
    check(world.layout.doors.find((d) => d.id === 'vault')?.locked, 'Wrong code unlocked vault')
    act(...vault)
    for (const i of [4, 1, 7]) button(i)
    stage(11)
    act('reel', 0, -3.6, 6.65)
    button()
    stage(12)
    act(...other)
    stage(12)
    act(...setup)
    stage(13)
    check(read('game').base === base, 'Filming location changed')
    // From here on only steering and keys control movement. The hunter, collisions,
    // doors and stamina use the live play loop until the car sequence starts.
    key('ShiftLeft', true)
    key('KeyW', true)
    for (const [x, z] of path) {
      let stuck = 0
      while (mode === 'play' && Math.hypot(p.x - x, p.z - z) > 0.15) {
        const before = { ...p }
        p.yaw = Math.atan2(x - p.x, p.z - z)
        p.pitch = 0
        time += dt
        play(dt)
        seconds += dt
        stuck = Math.hypot(p.x - before.x, p.z - before.z) < 0.001 ? stuck + dt : 0
        check(seconds < 12 && stuck < 1.8, 'Sprint stalled near waypoint ' + [x, z])
      }
    }
    check(mode === 'ending' && p.z > 23.5, 'Failed to reach car')
    check(stages.length === 14, 'Missing stage')
    return { base, hz, stages, seconds: +seconds.toFixed(3), stamina: +stamina.toFixed(3) }
  } finally {
    key('KeyW', false)
    key('ShiftLeft', false)
    world.draw = draw
  }
}
