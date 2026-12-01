export interface BinCategory {
  id: string;
  name: string;
  type: 'era' | 'genre';
  color: string;
  icon?: string;
  bannerImageUrl?: string;
  description: string;
  yearRange?: [number, number];
  tags: string[];
  crateIndex?: number;
  stemInstrument?: string;
  stemVariants?: string[];
}

export interface ControlsState {
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
  moveX: number; // joystick -1 to 1
  moveY: number; // joystick -1 to 1
  gyroEnabled: boolean;
  gyroAlpha: number;
  gyroBeta: number;
  gyroGamma: number;
  flightMode?: boolean;
  flightUp?: boolean;
  flightDown?: boolean;
}

export function isMobileOrTouchDevice(): boolean {
  if (typeof window === "undefined") return false;

  // 1. Primary pointer is coarse (touch screen on phones/tablets)
  if (window.matchMedia?.("(pointer: coarse)").matches) return true;

  // 2. Device has no hover capability (touch screens without mouse)
  if (window.matchMedia?.("(hover: none)").matches) return true;

  // 3. User agent matching common mobile/tablet devices
  const ua = (typeof navigator !== "undefined" && navigator.userAgent) ? navigator.userAgent : "";
  if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|Tablet/i.test(ua)) {
    return true;
  }

  // 4. Modern iPads on iPadOS reporting platform "MacIntel" with touch points
  if (typeof navigator !== "undefined") {
    if (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) {
      return true;
    }
  }

  // 5. Touchscreen devices with touch points that do not support fine hover
  if (typeof navigator !== "undefined" && navigator.maxTouchPoints > 0) {
    if (!window.matchMedia?.("(hover: hover)").matches || !window.matchMedia?.("(pointer: fine)").matches) {
      return true;
    }
  }

  return false;
}

