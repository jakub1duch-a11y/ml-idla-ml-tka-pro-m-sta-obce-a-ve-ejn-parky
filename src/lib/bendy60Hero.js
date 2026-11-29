// R02: user-approved, original footage of BENDY 60. Both encodes are silent.
// The master guard prevents accidental use on another product or changed geometry.
export const BENDY60_MASTER = '/media/studio/bendy-studio.webp';
export const BENDY60_MEDIA = {
  desktop: {
    video: 'https://media.base44.com/videos/public/6a3ee88c10959cd3588c4d68/008cf3f9067b422c40f14c6cd2a8388e_BENDY60_HERO_R02_desktop_web.mp4',
    poster: 'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/810b8e892b1c891987465f8463600e4c_BENDY60_HERO_R02_desktop.webp',
  },
  mobile: {
    video: 'https://media.base44.com/videos/public/6a3ee88c10959cd3588c4d68/a2cd64ea457549e29d93edf8ce106431_BENDY60_HERO_R02_mobile_web.mp4',
    poster: 'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/3e24252be27d5d0333e5edeb9fa41cbb_BENDY60_HERO_R02_mobile.webp',
  },
};

export function isBendy60HeroEnabled(product) {
  return product?.slug === 'mlzitko-bendy' && product.visual_master_verified === true &&
    product.visual_master_reference_url === BENDY60_MASTER;
}

export function getBendy60VideoMode({ mobile, reducedMotion, saveData, effectiveType }) {
  if (reducedMotion || saveData || /^(slow-)?2g$/.test(effectiveType || '')) return null;
  return mobile ? 'mobile' : 'desktop';
}
