function getAudioContext() {
    if (audioContext) return audioContext;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;

    try {
      audioContext = new AudioContextClass();
      masterGain = audioContext.createGain();
      masterGain.gain.value = 3.5;
      masterGain.connect(audioContext.destination);
      return audioContext;
    } catch (error) {
      console.warn("Game audio is unavailable:", error);
      return null;
    }
  }
