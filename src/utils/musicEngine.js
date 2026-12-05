/**
 * Original romantic instrumental, generated live with the Web Audio API.
 * No audio file, no external URL, no licensing concerns – it works offline
 * and adds nothing to the download size.
 *
 * Key of D major, 66 BPM, I–V–vi–IV: soft pad + gentle arpeggio + a simple
 * melody, all through a warm lowpass and a small hall reverb.
 */

const BPM = 66;
const BEAT = 60 / BPM;
const BAR = BEAT * 4;

const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);

const PROGRESSION = [
  { pad: [50, 57, 62, 66], bass: 38, arp: [62, 66, 69, 74, 69, 66, 62, 66] }, // D
  { pad: [45, 57, 61, 64], bass: 33, arp: [61, 64, 69, 73, 69, 64, 61, 64] }, // A
  { pad: [47, 54, 62, 66], bass: 35, arp: [62, 66, 71, 74, 71, 66, 62, 66] }, // Bm
  { pad: [43, 55, 62, 67], bass: 31, arp: [62, 67, 71, 74, 71, 67, 62, 67] }, // G
];

// melody notes per bar: [beat, midi note, length in beats]
const MELODY = [
  [
    [[0, 78, 1.5], [1.5, 76, 0.5], [2, 74, 2]],
    [[0, 76, 2], [2, 73, 2]],
    [[0, 74, 1.5], [1.5, 78, 0.5], [2, 78, 2]],
    [[0, 79, 1], [1, 78, 1], [2, 74, 2]],
  ],
  [
    [[0, 81, 2], [2, 78, 1], [3, 76, 1]],
    [[0, 73, 1], [1, 76, 1], [2, 81, 2]],
    [[0, 78, 1], [1, 74, 1], [2, 71, 2]],
    [[0, 74, 2], [2, 78, 2]],
  ],
];

function makeImpulse(ctx, seconds = 2.8) {
  const rate = ctx.sampleRate;
  const len = Math.floor(rate * seconds);
  const buf = ctx.createBuffer(2, len, rate);
  for (let ch = 0; ch < 2; ch += 1) {
    const data = buf.getChannelData(ch);
    for (let i = 0; i < len; i += 1) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.4);
    }
  }
  return buf;
}

export function createMusicEngine() {
  let ctx = null;
  let master = null;
  let bus = null;
  let timer = null;
  let pauseTimer = null;
  let nextBar = 0;
  let barIndex = 0;
  let playing = false;

  function build() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();

    master = ctx.createGain();
    master.gain.value = 0;

    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -20;
    comp.ratio.value = 3;

    bus = ctx.createGain();
    const tone = ctx.createBiquadFilter();
    tone.type = 'lowpass';
    tone.frequency.value = 3200;

    const wet = ctx.createGain();
    wet.gain.value = 0.42;
    const reverb = ctx.createConvolver();
    reverb.buffer = makeImpulse(ctx);

    bus.connect(tone);
    tone.connect(master);
    tone.connect(reverb);
    reverb.connect(wet);
    wet.connect(master);
    master.connect(comp);
    comp.connect(ctx.destination);
    return true;
  }

  function env(gainNode, t, attack, peak, hold, release) {
    const g = gainNode.gain;
    g.setValueAtTime(0.0001, t);
    g.exponentialRampToValueAtTime(peak, t + attack);
    g.setValueAtTime(peak, t + attack + hold);
    g.exponentialRampToValueAtTime(0.0001, t + attack + hold + release);
  }

  function voice({ type = 'sine', freq, t, attack, peak, hold, release, detune = 0, dest, vibrato = 0 }) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    osc.detune.value = detune;
    if (vibrato) {
      const lfo = ctx.createOscillator();
      const lg = ctx.createGain();
      lfo.frequency.value = 5;
      lg.gain.value = vibrato;
      lfo.connect(lg);
      lg.connect(osc.detune);
      lfo.start(t);
      lfo.stop(t + attack + hold + release + 0.1);
    }
    env(g, t, attack, peak, hold, release);
    osc.connect(g);
    g.connect(dest);
    osc.start(t);
    osc.stop(t + attack + hold + release + 0.1);
  }

  function scheduleBar(bar, t) {
    const chord = PROGRESSION[bar % 4];
    const cycle = Math.floor(bar / 4) % 2;

    // pad – slow, warm
    const padFilter = ctx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.value = 1000;
    padFilter.connect(bus);
    chord.pad.forEach((n) => {
      [-7, 7].forEach((d) => {
        voice({
          type: 'triangle',
          freq: midi(n),
          t,
          attack: 1.0,
          peak: 0.035,
          hold: BAR - 1.0,
          release: 1.2,
          detune: d,
          dest: padFilter,
        });
      });
    });

    // bass
    voice({ type: 'sine', freq: midi(chord.bass), t, attack: 0.05, peak: 0.12, hold: BEAT * 2, release: BEAT * 2, dest: bus });

    // arpeggio – soft plucks
    chord.arp.forEach((n, i) => {
      const at = t + i * (BEAT / 2);
      const soft = i % 2 === 0 ? 0.085 : 0.055;
      voice({ type: 'sine', freq: midi(n), t: at, attack: 0.008, peak: soft, hold: 0.02, release: 1.4, dest: bus });
      voice({ type: 'triangle', freq: midi(n + 12), t: at, attack: 0.008, peak: soft * 0.25, hold: 0.01, release: 0.7, dest: bus });
    });

    // melody
    MELODY[cycle][bar % 4].forEach(([beat, n, len]) => {
      voice({
        type: 'triangle',
        freq: midi(n),
        t: t + beat * BEAT,
        attack: 0.05,
        peak: 0.07,
        hold: Math.max(0.1, len * BEAT - 0.3),
        release: 0.9,
        dest: bus,
        vibrato: 5,
      });
    });
  }

  function tick() {
    if (!ctx) return;
    while (nextBar < ctx.currentTime + 1.2) {
      scheduleBar(barIndex, nextBar);
      nextBar += BAR;
      barIndex += 1;
    }
  }

  return {
    async play() {
      try {
        if (!ctx && !build()) return false;
        if (pauseTimer) {
          clearTimeout(pauseTimer);
          pauseTimer = null;
        }
        await ctx.resume();
        if (!timer) {
          if (nextBar < ctx.currentTime) nextBar = ctx.currentTime + 0.1;
          tick();
          timer = setInterval(tick, 250);
        }
        const now = ctx.currentTime;
        master.gain.cancelScheduledValues(now);
        master.gain.setValueAtTime(master.gain.value, now);
        master.gain.linearRampToValueAtTime(0.55, now + 2);
        playing = true;
        return true;
      } catch (e) {
        playing = false;
        return false;
      }
    },
    pause() {
      if (!ctx || !playing) return;
      playing = false;
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(0, now + 0.8);
      pauseTimer = setTimeout(() => {
        if (timer) clearInterval(timer);
        timer = null;
        if (ctx && !playing) ctx.suspend();
      }, 900);
    },
    isPlaying: () => playing,
    destroy() {
      if (timer) clearInterval(timer);
      if (pauseTimer) clearTimeout(pauseTimer);
      timer = null;
      playing = false;
      if (ctx) ctx.close().catch(() => {});
      ctx = null;
    },
  };
}
