import { expect, test } from 'bun:test';
import { radioDownloadType } from '../src/lib/radioDownload';

test('recorded MP3 radio downloads keep the correct audio format', () => {
  expect(radioDownloadType('audio/mpeg', '/recording.mp3')).toEqual({ type: 'audio/mpeg', extension: 'mp3' });
});
test('generic binary recordings use their known audio extension', () => {
  expect(radioDownloadType('application/octet-stream', '/recording.wav?token=example')).toEqual({ type: 'audio/wav', extension: 'wav' });
});
test('HTML access errors never become radio downloads', () => {
  expect(() => radioDownloadType('text/html', '/recording.mp3')).toThrow('Recording unavailable');
});