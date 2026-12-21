// MP4 (H.264 + AAC) export via WebCodecs, so phones and social apps can
// play/share the result. Falls back to WebM in Create when unsupported.
import { Muxer, ArrayBufferTarget } from 'mp4-muxer';

/* eslint-disable @typescript-eslint/no-explicit-any */
type AnyEncoder = any;

export function mp4Supported(): boolean {
  return typeof (globalThis as any).VideoEncoder !== 'undefined'
    && typeof (globalThis as any).AudioEncoder !== 'undefined'
    && typeof (globalThis as any).VideoFrame !== 'undefined';
}

async function pickVideoConfig(width: number, height: number, fps: number) {
  const VideoEncoder = (globalThis as any).VideoEncoder;
  for (const codec of ['avc1.640028', 'avc1.42001f', 'avc1.4d401f']) {
    const config = {
      codec, width, height,
      bitrate: 10_000_000,
      framerate: fps,
      avc: { format: 'avc' },
    };
    try {
      const support = await VideoEncoder.isConfigSupported(config);
      if (support.supported) return config;
    } catch { /* try next */ }
  }
  return null;
}

export async function encodeMp4(opts: {
  canvas: HTMLCanvasElement;
  drawFrame: (t: number) => void | Promise<void>;
  duration: number;
  audio: AudioBuffer;
  onProgress?: (ratio: number) => void;
}): Promise<Blob> {
  const { canvas, drawFrame, duration, audio, onProgress } = opts;
  const fps = 30;
  const width = canvas.width;
  const height = canvas.height;
  const videoConfig = await pickVideoConfig(width, height, fps);
  if (!videoConfig) throw new Error('H.264 encoding not supported on this device');

  const sampleRate = 44100;
  const channels = Math.min(2, audio.numberOfChannels);
  const muxer = new Muxer({
    target: new ArrayBufferTarget(),
    video: { codec: 'avc', width, height },
    audio: { codec: 'aac', numberOfChannels: channels, sampleRate },
    fastStart: 'in-memory',
  });

  const VideoEncoder = (globalThis as any).VideoEncoder;
  const AudioEncoder = (globalThis as any).AudioEncoder;
  const VideoFrame = (globalThis as any).VideoFrame;
  const AudioData = (globalThis as any).AudioData;

  let encodeError: Error | null = null;
  const videoEncoder: AnyEncoder = new VideoEncoder({
    output: (chunk: any, meta: any) => muxer.addVideoChunk(chunk, meta),
    error: (e: Error) => { encodeError = e; },
  });
  videoEncoder.configure(videoConfig);

  const audioEncoder: AnyEncoder = new AudioEncoder({
    output: (chunk: any, meta: any) => muxer.addAudioChunk(chunk, meta),
    error: (e: Error) => { encodeError = e; },
  });
  audioEncoder.configure({
    codec: 'mp4a.40.2',
    sampleRate,
    numberOfChannels: channels,
    bitrate: 128_000,
  });

  // Audio: resample to 44.1kHz then feed planar float32 chunks.
  const offline = new OfflineAudioContext(channels, Math.ceil(duration * sampleRate), sampleRate);
  const src = offline.createBufferSource();
  src.buffer = audio;
  src.connect(offline.destination);
  src.start();
  const rendered = await offline.startRendering();
  const chunkFrames = 1024;
  for (let offset = 0; offset < rendered.length; offset += chunkFrames) {
    const frames = Math.min(chunkFrames, rendered.length - offset);
    const data = new Float32Array(frames * channels);
    for (let ch = 0; ch < channels; ch++) {
      data.set(rendered.getChannelData(ch).subarray(offset, offset + frames), ch * frames);
    }
    const audioData = new AudioData({
      format: 'f32-planar',
      sampleRate,
      numberOfFrames: frames,
      numberOfChannels: channels,
      timestamp: Math.round((offset / sampleRate) * 1_000_000),
      data,
    });
    audioEncoder.encode(audioData);
    audioData.close();
  }

  // Video: step the scene frame by frame (faster than real time).
  const totalFrames = Math.max(1, Math.round(duration * fps));
  for (let i = 0; i < totalFrames; i++) {
    if (encodeError) throw encodeError;
    await drawFrame(i / fps);
    const frame = new VideoFrame(canvas, {
      timestamp: Math.round((i / fps) * 1_000_000),
      duration: Math.round(1_000_000 / fps),
    });
    videoEncoder.encode(frame, { keyFrame: i % fps === 0 });
    frame.close();
    if (videoEncoder.encodeQueueSize > 8) {
      await new Promise((r) => setTimeout(r, 0));
    }
    if (i % 15 === 0) onProgress?.(i / totalFrames);
  }

  await videoEncoder.flush();
  await audioEncoder.flush();
  if (encodeError) throw encodeError;
  muxer.finalize();
  onProgress?.(1);
  return new Blob([muxer.target.buffer], { type: 'video/mp4' });
}
