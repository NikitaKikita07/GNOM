function playGrassStep() {
    // A quiet airy brush of grass, without the low thump of a hard surface.
    const context = getAudioContext();
    if (!context) return;
    if (context.state === "suspended") context.resume().catch(() => {});

    const duration = 0.5;
    const frameCount = Math.floor(context.sampleRate * duration);
    const buffer = context.createBuffer(1, frameCount, context.sampleRate);
    const samples = buffer.getChannelData(0);
    for (let i = 0; i < frameCount; i++) samples[i] = Math.random() * 2 - 1;

    const source = context.createBufferSource();
    const filter = context.createBiquadFilter();
    const gain = context.createGain();
    const start = context.currentTime;
    source.buffer = buffer;
    filter.type = "bandpass";
    filter.Q.setValueAtTime(0.55, start);
    const rustleTone = 1550 + Math.random() * 550;
    filter.frequency.setValueAtTime(rustleTone, start);
    filter.frequency.exponentialRampToValueAtTime(rustleTone * 0.72, start + duration);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(0.012, start + 0.045);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    source.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);
    source.start(start);
    source.stop(start + duration);
  }
