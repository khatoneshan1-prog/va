// Test bundle only. Keep actual movement, sight, actors, door swings, stamina,
// footfalls and interaction checks live. The route supplies steering and key presses.
window.walkCampaign = function (base, hz = 30, stream = 127) {
  const priorSave = JSON.stringify(read('game'))
  // Replay a fixed random stream. Recovery always uses an earned checkpoint.
  const random = Math.random
  let seed = stream
  Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const draw = world.draw,
    dt = 1 / hz
  let retryStages = [],
    meters = 0,
    clock = 0,
    stages = [],
    crossings = 0,
    segment = 'gate'
  function key(code, down = true) {
    window.dispatchEvent(new KeyboardEvent(down ? 'keydown' : 'keyup', { code }))
  }
  function tap(code) {
    key(code)
    key(code, false)
  }
  function check(ok, why) {
    if (!ok)
      throw Error(
        JSON.stringify({
          why,
          segment,
          stage: state.stage,
          mode,
          p,
          hunter: ai.state,
          at: world.foe.root.position,
          aim: current?.id,
          clock,
          stamina,
          exhausted,
          blocked: world.layout.doors.filter((d) => d.motion?.blocked).map((d) => d.id),
        }),
      )
  }
  function step() {
    const start = { ...p }
    time += dt
    clock += dt
    play(dt)
    meters += dist(start, p)
    check(mode !== 'attack', 'Caught')
    check(mode === 'ending' || !world.layout.hit(p.x, p.z, p.y, 0.223), 'Solid contact')
  }
  function wait(duration) {
    for (let j = 0; j < Math.ceil(duration * hz) && mode === 'play'; j++) step()
  }
  function walk(...route) {
    key('KeyW')
    for (const [x, z] of route) {
      let start = clock
      while (mode === 'play' && Math.hypot(p.x - x, p.z - z) > 0.103) {
        p.yaw = Math.atan2(x - p.x, p.z - z)
        p.pitch = 0
        step()
        check(clock - start < 13, 'Blocked walking to ' + x + ',' + z)
      }
    }
    key('KeyW', false)
  }
  function interact(id, item) {
    check(mode === 'play', 'No player control')
    const a = world.items
      .filter((a) => a.id === id && (!item || a.item === item))
      .sort((a, b) => dist(p, a) - dist(p, b))[0]
    p.pitch = Math.atan2(a.y - p.y - eye, Math.hypot(a.x - p.x, a.z - p.z))
    p.yaw = Math.atan2(a.x - p.x, p.z - a.z)
    step()
    check(
      current === a || (id === 'entry' && current?.id === 'friend' && state.stage === 6),
      'Target ' + id,
    )
    tap('KeyE')
    if (id === 'drawer') {
      wait(0.49)
      check(current === a && canTake(a, state.stage), 'Missing ' + item)
      tap('KeyE')
      check(!a.pickup.visible, 'Duplicate pickup')
    }
  }
  function door() {
    const d = world.layout.doors
      .filter((d) => d.id === 'door')
      .sort((a, b) => dist(p, a) - dist(p, b))[0]
    if (!d.open) {
      interact('door')
      crossings++
    }
    wait(0.94)
    check(d.open, 'Door did not open')
  }
  function stage(n) {
    check(
      state.stage === n &&
        (nightmare() ? JSON.stringify(read('game')) === priorSave : read('game').stage === n),
      'Stage ' + n,
    )
    stages.push(n)
    segment = 'after ' + n
  }
  function button(i = 1) {
    check(mode === 'panel', 'Missing panel')
    $('panel').querySelectorAll('button')[i - 1].click()
  }
  function leg(n, fn) {
    for (let tries = 0; tries < 5; tries++) {
      try {
        fn()
        if (n < 13) stage(n + 1)
        return
      } catch (e) {
        if (nightmare() || mode !== 'attack' || tries === 4) throw e
        const saved = read('game')
        check(saved.stage === n, 'Missing retry')
        retryStages.push(n)
        reset(saved)
        if (n > 7) tap('KeyF')
        if (n > 7 && n < 13 && tries % 2) tap('KeyC')
        wait(tries * 0.65)
      }
    }
  }
  function recordGoal(id) {
    interact(id)
    wait(1.84)
    button()
  }
  function repel() {
    if (!torch) tap('KeyF')
    const m = world.foe.root.position
    for (let i = 0; i < 8 * hz; i++) {
      p.yaw = Math.atan2(m.x - p.x, p.z - m.z)
      p.pitch = 0
      step()
      if (dist(m, p) < 3.15 && world.layout.see(p, m)) break
    }
    tap('KeyF')
  }
  const dining = base === 'dining'
  function toCase() {
    const sign = dining ? 1 : -1
    walk([sign * 2.52, 5.51])
    door()
    walk(
      [sign * 4.86, 5.5],
      ...(dining
        ? [[5.05, 4.27]]
        : [
            [-5.62, 6.92],
            [-7.83, 6.97],
          ]),
    )
  }
  function returnHall() {
    walk(
      ...(dining
        ? [[5.08, 5.5]]
        : [
            [-5.62, 6.92],
            [-5.62, 5.52],
          ]),
      [0, 5.5],
    )
  }
  try {
    world.draw = () => {}
    stage(0)
    walk([0, 22.58])
    interact('gate')
    stage(1)
    wait(1.48)
    walk([0, 10.43])
    interact('entry')
    stage(2)
    wait(1.1)
    walk([0, 6], [0, -4.3], [2.46, -6])
    door()
    walk([5.75, -6], [6.14, -4.86])
    interact('drawer', 'fuse')
    stage(3)
    walk(
      [5.75, -5.23],
      [5.75, -6],
      [1.35, -6],
      [1.35, -3.52],
      [1.35, 3.55],
      [0, 4.31],
      [0, -4.42],
      [2.5, -7.2],
    )
    interact('breaker')
    stage(4)
    walk([0, -4.42], [0, 4.31], [1.35, 3.55], [1.35, -3.6], [0, -4.36], [0, 5.5])
    toCase()
    interact(base)
    stage(5)
    returnHall()
    walk([0, -4.56], [-1.35, -4.56])
    recordGoal('portrait')
    stage(6)
    walk([0, -4.56], [0, 7.36])
    interact('entry')
    check(mode === 'parting', 'Missing departure')
    $('skip').click()
    stage(7)
    leg(7, () => {
      tap('KeyF')
      walk([-1.35, 3.56], [-1.35, -3.62], [0, -4.38], [0, 5.52], [-2.51, 5.52])
      if (!duck) tap('KeyC')
      door()
      walk([-4.78, 5.52], [-6.07, 4.15])
      interact('drawer', 'key')
      button()
    })
    leg(8, () => {
      if (difficulty) {
        if (duck) tap('KeyC')
        key('ShiftLeft')
      }
      walk([-4.78, 5.52], [1.35, 5.63])
      interact('attic')
    })
    leg(9, () => {
      wait(difficulty ? 0.42 : 1.15)
      walk([1.35, 3.56], [1.35, -3.67])
      if (difficulty) walk([3.56, -5.41])
      else walk([0, -6.27])
      key('ShiftLeft', false)
      recordGoal('plate')
    })
    leg(10, () => {
      if (difficulty) {
        if (duck) tap('KeyC')
        // Circle the figure near the black glass and come back past her left shoulder.
        key('ShiftLeft', false)
        repel()
        key('ShiftLeft')
        walk([3.48, -6.89], [0.17, -6.81], [0.14, -4.38], [1.35, -3.55])
      } else walk([1.35, -3.67])
      walk(
        [1.35, 3.56],
        [1.35, 5.42],
        [0, 5.42],
        [0, -4.38],
        [-1.35, -3.62],
        [-1.35, 3.55],
        [0, 4.37],
        [0, -4.37],
        [1.35, -3.52],
        [1.35, 3.55],
        [0, 3.58],
      )
      key('ShiftLeft', false)
      interact('vault')
      for (const digit of [
        [7, 1, 3],
        [3, 1, 7],
        [6, 8, 2],
      ][difficulty])
        button(digit)
    })
    leg(11, () => {
      wait(difficulty ? 0.42 : 1.19)
      if (difficulty) key('ShiftLeft')
      walk(difficulty ? [0.15, 5.75] : [0, 6.65])
      interact('reel')
      button()
    })
    leg(12, () => {
      if (difficulty) {
        key('ShiftLeft')
        // Draw her past the projectionist's chair before doubling back to the stairs.
        walk([3.23, 5.79], [4.2, 8.55])
        key('ShiftLeft', false)
        repel()
        key('ShiftLeft')
        walk([5.88, 8.55], [5.87, 5.71], [0.14, 5.71], [0.14, 4.27])
      }
      walk([0, 3.96], [1.35, 3.55], [1.35, -3.62], [0, -4.37], [0, 5.5])
      toCase()
      interact(base)
    })
    leg(13, () => {
      if (duck) tap('KeyC')
      key('ShiftLeft')
      returnHall()
      walk([0, 24.3])
    })
    check(mode === 'ending', 'Missing ending')
    return {
      base,
      difficulty,
      hz,
      stages,
      retryStages,
      meters: Math.round(meters),
      seconds: Math.round(clock),
      crossings,
    }
  } finally {
    key('ShiftLeft', false)
    key('KeyW', false)
    world.draw = draw
    Math.random = random
  }
}
