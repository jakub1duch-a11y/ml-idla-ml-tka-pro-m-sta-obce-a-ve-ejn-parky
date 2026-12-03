// BENDY 60 verified real footage: R04 desktop native-width crop, R02 mobile. Both encodes are silent.
// The master guard prevents accidental use on another product or changed geometry.
export const BENDY60_MASTER = '/media/studio/bendy-studio.webp';
export const BENDY60_MEDIA = {
  desktop: {
    video: 'https://media.base44.com/videos/public/6a3ee88c10959cd3588c4d68/d6d42f96919fe1a54dd211c511a71ccf_BENDY60_HERO_R04_desktop_web.mp4',
    poster: 'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/7f26b31a099476c8538bfa515fb5aeff_BENDY60_HERO_R04_desktop.webp',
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
  if (reducedMotion || saveData || /^(slow-)?2g$/.test(effectiveType || '') || (!mobile && effectiveType === '3g')) return null;
  return mobile ? 'mobile' : 'desktop';
}
