/**
 * Simple Web Audio API Synthesizer for Chakra Frequencies
 */

export class FrequencySynth {
  private ctx: AudioContext | null = null;
  private oscillators: OscillatorNode[] = [];
  private gainNodes: GainNode[] = [];
  private masterGain: GainNode | null = null;

  constructor() {
    // Initialize on user interaction usually, but we'll set up the context lazily
  }

  private init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      this.masterGain = this.ctx.createGain();
      this.masterGain.connect(this.ctx.destination);
      this.masterGain.gain.value = 0.3; // Default volume
    }
  }

  play(hz: number, type: 'quick' | 'deep' | 'sleep' | 'pure' | 'binaural' | 'nature') {
    this.stop(); // Stop any existing sounds
    this.init();
    if (!this.ctx || !this.masterGain) return;
    
    // Resume context if suspended (browser policy)
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(0, now);
    this.masterGain.gain.linearRampToValueAtTime(0.3, now + 0.5); // Fade in

    switch (type) {
      case 'pure':
        this.createOscillator(hz, 'sine');
        break;
      
      case 'deep':
        this.createOscillator(hz, 'sine', 0.8);
        this.createOscillator(hz / 2, 'sine', 0.4); // Sub-octave
        break;

      case 'quick':
        this.createOscillator(hz, 'triangle', 0.6);
        break;

      case 'sleep':
        this.createOscillator(hz, 'sine', 0.5);
        this.createOscillator(hz - 2, 'sine', 0.3); // Slight detune for beating
        // Add LFO for gentle pulsing
        this.addLFO(0.1, 0.2); 
        break;

      case 'binaural':
        // Requires stereo separation
        this.createStereoBinaural(hz, 4); // 4Hz theta wave difference
        break;

      case 'nature':
        this.createOscillator(hz, 'sine', 0.4);
        this.createPinkNoise(0.15);
        break;

      default:
        this.createOscillator(hz, 'sine');
    }
  }

  stop() {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    
    // Fade out
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
    this.masterGain.gain.linearRampToValueAtTime(0, now + 0.5);

    setTimeout(() => {
      this.oscillators.forEach(osc => {
        try { osc.stop(); osc.disconnect(); } catch (e) {}
      });
      this.oscillators = [];
      // Keep context alive, just stop nodes
    }, 550);
  }

  private createOscillator(freq: number, type: OscillatorType, vol: number = 1) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.value = vol;

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start();
    this.oscillators.push(osc);
  }

  private createStereoBinaural(freq: number, beatFreq: number) {
    if (!this.ctx || !this.masterGain) return;

    // Left Ear
    const oscL = this.ctx.createOscillator();
    const pannerL = this.ctx.createStereoPanner();
    oscL.frequency.value = freq;
    pannerL.pan.value = -1;
    oscL.connect(pannerL);
    pannerL.connect(this.masterGain);
    oscL.start();
    this.oscillators.push(oscL);

    // Right Ear
    const oscR = this.ctx.createOscillator();
    const pannerR = this.ctx.createStereoPanner();
    oscR.frequency.value = freq + beatFreq;
    pannerR.pan.value = 1;
    oscR.connect(pannerR);
    pannerR.connect(this.masterGain);
    oscR.start();
    this.oscillators.push(oscR);
  }

  private addLFO(rate: number, depth: number) {
    if (!this.ctx || !this.masterGain) return;
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    
    lfo.frequency.value = rate;
    lfoGain.gain.value = depth; // Modulate volume by this amount
    
    lfo.connect(lfoGain);
    lfoGain.connect(this.masterGain.gain);
    lfo.start();
    this.oscillators.push(lfo);
  }

  private createPinkNoise(vol: number) {
    if (!this.ctx || !this.masterGain) return;
    const bufferSize = 4096;
    const pinkNoise = this.ctx.createScriptProcessor(bufferSize, 1, 1);
    
    pinkNoise.onaudioprocess = function(e) {
      const output = e.outputBuffer.getChannelData(0);
      let b0, b1, b2, b3, b4, b5, b6;
      b0 = b1 = b2 = b3 = b4 = b5 = b6 = 0.0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        output[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
        output[i] *= 0.11; // (roughly) compensate for gain
        b6 = white * 0.115926;
      }
    };

    const gain = this.ctx.createGain();
    gain.gain.value = vol;
    pinkNoise.connect(gain);
    gain.connect(this.masterGain);
    // ScriptProcessor doesn't need start(), but we track it to disconnect
    // Note: ScriptProcessor is deprecated but widely supported. AudioWorklet is better but more complex for this snippet.
    // For this prototype, we'll treat it as a node to disconnect.
    this.gainNodes.push(gain); 
  }
}

export const synth = new FrequencySynth();
