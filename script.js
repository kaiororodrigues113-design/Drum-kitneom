const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

// Função para criar sons de bateria estilo rock
function playDrum(type) {
  const now = audioCtx.currentTime;

  switch (type) {
    case "A": // Kick
      const kick = audioCtx.createOscillator();
      const kickGain = audioCtx.createGain();
      kick.type = "sine";
      kick.frequency.setValueAtTime(150, now);
      kick.frequency.exponentialRampToValueAtTime(50, now + 0.5);
      kickGain.gain.setValueAtTime(1, now);
      kickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
      kick.connect(kickGain).connect(audioCtx.destination);
      kick.start();
      kick.stop(now + 0.5);
      break;

    case "S": // Snare
      const snare = audioCtx.createBufferSource();
      const buffer = audioCtx.createBuffer(1, audioCtx.sampleRate * 0.2, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1; // White noise
      snare.buffer = buffer;
      const snareGain = audioCtx.createGain();
      snare.connect(snareGain).connect(audioCtx.destination);
      snareGain.gain.setValueAtTime(0.7, now);
      snareGain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
      snare.start();
      snare.stop(now + 0.2);
      break;

    case "D": // Hi-hat
      const hat = audioCtx.createBufferSource();
      const hatBuffer = audioCtx.createBuffer(1, audioCtx.sampleRate * 0.05, audioCtx.sampleRate);
      const hatData = hatBuffer.getChannelData(0);
      for (let i = 0; i < hatData.length; i++) hatData[i] = Math.random() * 2 - 1; // White noise rápido
      hat.buffer = hatBuffer;
      const hatGain = audioCtx.createGain();
      hat.connect(hatGain).connect(audioCtx.destination);
      hatGain.gain.setValueAtTime(0.3, now);
      hatGain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);
      hat.start();
      hat.stop(now + 0.05);
      break;

    case "F": // Tom médio
      const tom = audioCtx.createOscillator();
      const tomGain = audioCtx.createGain();
      tom.type = "sine";
      tom.frequency.setValueAtTime(200, now);
      tom.frequency.exponentialRampToValueAtTime(100, now + 0.4);
      tomGain.gain.setValueAtTime(0.6, now);
      tomGain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
      tom.connect(tomGain).connect(audioCtx.destination);
      tom.start();
      tom.stop(now + 0.4);
      break;

    case "G": // Tom grave
      const lowTom = audioCtx.createOscillator();
      const lowGain = audioCtx.createGain();
      lowTom.type = "sine";
      lowTom.frequency.setValueAtTime(100, now);
      lowTom.frequency.exponentialRampToValueAtTime(50, now + 0.5);
      lowGain.gain.setValueAtTime(0.6, now);
      lowGain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
      lowTom.connect(lowGain).connect(audioCtx.destination);
      lowTom.start();
      lowTom.stop(now + 0.5);
      break;

    default:
      console.log("Tecla sem som definido:", type);
  }
}

// Selecionando pads
const pads = document.querySelectorAll('.pad');

pads.forEach(pad => {
  pad.addEventListener('click', () => triggerPad(pad.dataset.key));
});

// Atalho de teclado
window.addEventListener('keydown', e => {
  const key = e.key.toUpperCase();
  triggerPad(key);
});

// Função de trigger com efeito visual
function triggerPad(key) {
  const pad = document.querySelector(`.pad[data-key="${key}"]`);
  if (!pad) return;

  pad.classList.add('active');
  setTimeout(() => pad.classList.remove('active'), 120);

  playDrum(key);
}
