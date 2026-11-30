// Original music-box phrase; no recordings or third-party music.
const NOTES = [72,76,79,76,74,77,81,79,76,79,84,83,81,79,76,74,72,76,79,84,81,77,74,72];
const BEAT = .34;
export const MUSIC_DURATION = NOTES.length * BEAT + 1.1;

export function createMelodyWav(sampleRate = 16000) {
  const count = Math.ceil(MUSIC_DURATION * sampleRate);
  const samples = new Float32Array(count);
  NOTES.forEach((note, index) => {
    const frequency = 440 * 2 ** ((note - 69) / 12);
    const offset = Math.round(index * BEAT * sampleRate);
    for (let i = 0; i < sampleRate * .9 && offset + i < count; i++) {
      const t = i / sampleRate;
      const attack = Math.min(1, t / .006);
      const envelope = attack * Math.exp(-t * 7);
      samples[offset + i] += .26 * envelope * (Math.sin(2 * Math.PI * frequency * t) + .2 * Math.sin(2 * Math.PI * frequency * 2 * t));
    }
  });
  const buffer = new ArrayBuffer(44 + count * 2);
  const view = new DataView(buffer);
  const ascii = (offset, value) => [...value].forEach((char, i) => view.setUint8(offset + i, char.charCodeAt(0)));
  ascii(0, 'RIFF'); view.setUint32(4, 36 + count * 2, true); ascii(8, 'WAVE'); ascii(12, 'fmt ');
  view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true); view.setUint32(28, sampleRate * 2, true); view.setUint16(32, 2, true); view.setUint16(34, 16, true);
  ascii(36, 'data'); view.setUint32(40, count * 2, true);
  samples.forEach((value, i) => view.setInt16(44 + i * 2, Math.round(Math.max(-1, Math.min(1, value)) * 32767), true));
  return new Uint8Array(buffer);
}
