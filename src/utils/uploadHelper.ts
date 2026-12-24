// Files to upload to GCP bucket
export const filesToUpload = {
  // Root level files
  root: [
    'compliance-badges.png',
    'favicon.svg',
    'logo.svg', 
    'logo1.svg',
    'placeholder.svg',
    'vision.png',
    'image.png'
  ],
  
  // Integration files (from public/integrations/)
  integrations: [
    '677a5c91793a5-Calendly.png',
    'ElevenLabs_logo.png',
    'exotel.png',
    'NicePng_fedex-logo-png-transparent_802295.png',
    'pngwing.com.png',
    'ServiceNow_logo_PNG5.png',
    'TTML.NS_BIG.png',
    'whatsapp.png'
  ]
};

// GCP upload commands
export const getUploadCommands = () => {
  const commands = [];
  
  // Root files
  filesToUpload.root.forEach(file => {
    commands.push(`gsutil cp public/${file} gs://acmevoice-website-assets/`);
  });
  
  // Integration files
  filesToUpload.integrations.forEach(file => {
    commands.push(`gsutil cp public/integrations/${file} gs://acmevoice-website-assets/integrations/`);
  });
  
  // Folder uploads
  commands.push('gsutil -m cp -r public/audios/* gs://acmevoice-website-assets/audios/');
  commands.push('gsutil -m cp -r public/images/* gs://acmevoice-website-assets/images/');
  
  return commands;
};