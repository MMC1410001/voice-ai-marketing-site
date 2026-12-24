// GCP Storage bucket configuration with fallback
const GCP_BUCKET_BASE_URL = process.env.NEXT_PUBLIC_GCP_ASSETS_URL || 'https://storage.googleapis.com/acmevoice-website-assets';

export const ASSET_URLS = {
  // Audio files
  audios: {
    india: `${GCP_BUCKET_BASE_URL}/audios/India`,
    saudi: `${GCP_BUCKET_BASE_URL}/audios/Saudi`,
  },

  // Image files
  images: {
    base: `${GCP_BUCKET_BASE_URL}/images`,
    blogs: `${GCP_BUCKET_BASE_URL}/images/blogs`,
  },

  // Integration logos
  integrations: `${GCP_BUCKET_BASE_URL}/integrations`,
};

// Helper function to get asset URL with fallback
export const getAssetUrl = (path: string): string => {
  return `${GCP_BUCKET_BASE_URL}/${path}`;
};

// Helper function for integration logos with fallback
export const getIntegrationLogo = (filename: string): string => {
  return `${ASSET_URLS.integrations}/${filename}`;
};

// Helper function for audio files
export const getAudioUrl = (region: 'india' | 'saudi', filename: string): string => {
  return `${ASSET_URLS.audios[region]}/${filename}`;
};

// Helper function for images
export const getImageUrl = (path: string): string => {
  return `${ASSET_URLS.images.base}/${path}`;
};

// Helper function with local fallback
export const getAssetUrlWithFallback = (path: string): string => {
  return `${GCP_BUCKET_BASE_URL}/${path}`;
};

// Files that need to be uploaded to GCP bucket root:
export const ROOT_ASSETS_TO_UPLOAD = [
  'compliance-badges.png',
  'favicon.svg',
  'logo.svg',
  'logo1.svg',
  'placeholder.svg',
  'vision.png',
  'image.png'
];