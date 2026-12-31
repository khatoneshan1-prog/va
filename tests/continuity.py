"""Look for unexpected coincident silences, dark frames and stalled time in the foyer."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[2]
with sync_playwright() as pw:
    browser = pw.chromium.launch(
        executable_path=os.environ.get('CHROMIUM', '/usr/bin/chromium'),
        args=['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--disable-dev-shm-usage'],
    )
    page = browser.new_page(viewport=dict(width=568, height=304), service_workers='block')
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.route('**/game.js', lambda r: r.fulfill(
        path=root / 'scratch' / 'qa.js', content_type='application/javascript'))
    # Observe the final mixed signal after the compressor without changing the route to speakers.
    page.add_init_script("""
    localStorage.setItem('villa5.prefs',JSON.stringify({quality:0,adaptive:false,stats:true,autoTalk:true}))
    window.AudioContext = class extends window.AudioContext {
        createDynamicsCompressor() {
            const compressor=super.createDynamicsCompressor()
            const monitor=window.monitor=this.createAnalyser()
            monitor.fftSize=4096
            compressor.connect(monitor)
            return compressor
        }
    }
    """)
    page.goto('http://127.0.0.1:3178')
    page.click('#new')
    page.click('#begin')
    page.wait_for_selector('#skip', timeout=120000)
    page.click('#skip')
    page.evaluate('qa.stageSet(4);qa.pose(0,0,7.83,0,.025)')
    # Monitor the mixer in the audio rendering thread. A frame gap on a software
    # renderer can last seconds, so checking samples only at frame time misses cuts.
    page.evaluate("""async()=>{
        const ctx=monitor.context
        const src=`
            class Signal extends AudioWorkletProcessor {
                process(inputs) {
                    const track=inputs[0][0]
                    if(!track) return true
                    let peak=0
                    for (const x of track) peak=Math.max(peak,Math.abs(x))
                    this.high=Math.max(this.high||0,peak)
                    this.num=(this.num||0)+track.length
                    if(this.num>=sampleRate/10) {
                        this.port.postMessage([this.high,this.num,currentFrame+track.length])
                        this.high=this.num=0
                    }
                    return true
                }
            }
            registerProcessor("signal",Signal)
        `
        const url=URL.createObjectURL(new Blob([src],{type:"text/javascript"}))
        await ctx.audioWorklet.addModule(url)
        URL.revokeObjectURL(url)
        const signal=window.signal=new AudioWorkletNode(ctx,"signal")
        window.levels=[]
        signal.port.onmessage=e=>levels.push(e.data)
        monitor.connect(signal)
        // The extra analysis branch outputs zero. Original audio is unchanged.
        signal.connect(ctx.destination)
    }""")
    page.wait_for_timeout(3000)
    report = page.evaluate("""async()=>{
        levels.length=0
        const gl=document.querySelector('#view').getContext('webgl2')
        const stats={frames:0, silent:0, dim:0, suspended:0, paused:0, longest:0, minPeak:1,
                     maxPeak:0, contextLost:0}
        const start=performance.now(),at=qa.data.elapsed,startAudio=monitor.context.currentTime
        const rate=monitor.context.sampleRate
        let last=start
        function observe(){
            const now=performance.now()
            stats.frames++
            stats.longest=Math.max(stats.longest,now-last)
            last=now
            if(monitor.context.state!=='running') stats.suspended++
            if(qa.lighting.beam.value<.1 || qa.lighting.ambient.value<.1 || qa.lighting.power.value<.1) stats.dim++
            if(!qa.playing) stats.paused++
            if(gl.isContextLost()) stats.contextLost++
        }
        do {
            await new Promise(requestAnimationFrame)
            observe()
        } while((performance.now()-start < 45000 || monitor.context.currentTime-startAudio < 45)
                && performance.now()-start < 100000)
        // Audio worklet messages can queue behind a very slow software draw.
        // Include only complete windows bounded by the two audio timestamps.
        const end=performance.now(),endAudio=monitor.context.currentTime,gameSeconds=qa.data.elapsed-at
        window.requestAnimationFrame=()=>0
        for(let i=0;i<100 && (!levels.length || levels.at(-1)[2]<endAudio*rate);i++)
            await new Promise(resolve=>setTimeout(resolve,25))
        let n=0,previous=0,blocks=0,missing=0
        for(const [peak,samples,frame] of levels){
            if(frame-samples < startAudio*rate || frame > endAudio*rate) continue
            if(previous)missing+=frame-previous-samples
            previous=frame
            blocks++
            n+=samples
            stats.minPeak=Math.min(stats.minPeak,peak)
            stats.maxPeak=Math.max(stats.maxPeak,peak)
            if(peak<1e-6) stats.silent++
        }
        return {...stats,blocks,missing,audioSeconds:n/rate,audioClock:endAudio-startAudio,
                wallSeconds:(end-start)/1000,gameSeconds}
    }""")
    print('Rendered idle pass', report, flush=True)
    assert report['audioSeconds'] > 40 and report['blocks'] > 390
    assert not report['missing'] and abs(report['audioClock'] - report['audioSeconds']) < .22
    assert report['frames'] > 4 and report['gameSeconds'] > 0
    assert not any(report[k] for k in ('silent', 'suspended', 'dim', 'paused', 'contextLost'))
    # Exercise longer game time without the CPU cost of drawing each frame.
    simulated = page.evaluate("""()=>{
        const draw=qa.world.draw
        let count=0, dark=0
        qa.world.draw=(t,dt,lamp,record,power)=>{ count++; if(lamp<.1 || power<.1)dark++ }
        const start=qa.data.elapsed
        try {
            for(let i=0;i<9000;i++)qa.play(1/30)
        } finally {qa.world.draw=draw}
        return {count,dark,elapsed:qa.data.elapsed-start,mode:qa.mode,audio:qa.audio.state}
    }""")
    print('Simulated idle pass', simulated)
    assert simulated['count'] == 9000 and not simulated['dark']
    assert simulated['mode'] == 'play' and simulated['audio'] == 'running'
    page.evaluate("document.querySelector('#pause').click()")
    summary = page.locator('#panel .timings')
    summary.locator('summary').evaluate('el=>el.click()')
    assert 'FPS' in summary.inner_text() and 'P95' in summary.inner_text()
    assert page.evaluate('qa.world.meter.summary().count')>=report['frames']-1
    print('Pause report',summary.inner_text())
    assert not errors, errors
    browser.close()
