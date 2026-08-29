// Web Audio and Native Push Notification helpers for The Healthy Club PWA

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  } catch {
    return null;
  }
}

/**
 * Plays an audible notification tone using the Web Audio API without external audio assets.
 */
export function playNotificationSound(isUrgent: boolean = false): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const gainNode = ctx.createGain();
    gainNode.connect(ctx.destination);

    if (isUrgent) {
      // Two-tone urgent beep (880Hz -> 1100Hz)
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.setValueAtTime(1100, now + 0.12);

      gainNode.gain.setValueAtTime(0.01, now);
      gainNode.gain.linearRampToValueAtTime(0.25, now + 0.03);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

      osc.connect(gainNode);
      osc.start(now);
      osc.stop(now + 0.36);

      // Repeat second chime
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      gain2.connect(ctx.destination);
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(987, now + 0.18);
      osc2.frequency.setValueAtTime(1318, now + 0.28);

      gain2.gain.setValueAtTime(0.01, now + 0.18);
      gain2.gain.linearRampToValueAtTime(0.25, now + 0.22);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.55);

      osc2.connect(gain2);
      osc2.start(now + 0.18);
      osc2.stop(now + 0.56);
    } else {
      // Harmonic gentle chime (523Hz -> 659Hz)
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.12); // E5

      gainNode.gain.setValueAtTime(0.01, now);
      gainNode.gain.linearRampToValueAtTime(0.18, now + 0.04);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

      osc.connect(gainNode);
      osc.start(now);
      osc.stop(now + 0.46);
    }

    // Trigger haptic vibration if supported on device
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      if (isUrgent) {
        navigator.vibrate([150, 80, 200, 80, 250]);
      } else {
        navigator.vibrate([120, 60, 120]);
      }
    }
  } catch {
    // Graceful fallback if audio context blocked by browser autoplay policy
  }
}

/**
 * Requests Native Browser Notification permission
 */
export async function requestBrowserNotificationPermission(): Promise<NotificationPermission | 'unsupported'> {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  try {
    const permission = await Notification.requestPermission();
    return permission;
  } catch {
    return 'denied';
  }
}

/**
 * Sends a native browser push notification if permissions are granted
 */
export function sendBrowserPushNotification(title: string, body: string, tag?: string): void {
  if (typeof window === 'undefined' || !('Notification' in window)) return;
  if (Notification.permission !== 'granted') return;

  try {
    new Notification(title, {
      body,
      tag: tag || 'the-healthy-club',
      icon: '/favicon.ico',
    });
  } catch {
    // Ignore notification errors in iframe/sandboxed environments
  }
}
