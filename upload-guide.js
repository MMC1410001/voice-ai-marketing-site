#!/usr/bin/env node

console.log('=== Files to Upload to GCP Bucket ===\n');

console.log('📁 Root level files (upload to gs://acmevoice-website-assets/):');
const rootFiles = [
  'compliance-badges.png',
  'favicon.svg',
  'logo.svg', 
  'logo1.svg',
  'placeholder.svg',
  'vision.png',
  'image.png'
];

rootFiles.forEach(file => {
  console.log(`   • ${file}`);
});

console.log('\n📁 Integration files (upload to gs://acmevoice-website-assets/integrations/):');
const integrationFiles = [
  '677a5c91793a5-Calendly.png',
  'ElevenLabs_logo.png',
  'exotel.png',
  'NicePng_fedex-logo-png-transparent_802295.png',
  'pngwing.com.png',
  'ServiceNow_logo_PNG5.png',
  'TTML.NS_BIG.png',
  'whatsapp.png'
];

integrationFiles.forEach(file => {
  console.log(`   • ${file}`);
});

console.log('\n📁 Folders to upload:');
console.log('   • public/audios/ → gs://acmevoice-website-assets/audios/');
console.log('   • public/images/ → gs://acmevoice-website-assets/images/');

console.log('\n=== Upload Commands ===\n');

console.log('# Upload root files:');
rootFiles.forEach(file => {
  console.log(`gsutil cp public/${file} gs://acmevoice-website-assets/`);
});

console.log('\n# Upload integration files:');
integrationFiles.forEach(file => {
  console.log(`gsutil cp public/integrations/${file} gs://acmevoice-website-assets/integrations/`);
});

console.log('\n# Upload folders:');
console.log('gsutil -m cp -r public/audios/* gs://acmevoice-website-assets/audios/');
console.log('gsutil -m cp -r public/images/* gs://acmevoice-website-assets/images/');

console.log('\n=== Your Asset Configuration is Ready! ===');
console.log('✅ Asset helper functions created in src/config/assets.ts');
console.log('✅ IntegrationsSection updated to use helper functions');
console.log('✅ Navbar updated to use GCP bucket logo');
console.log('✅ Next.js config updated with GCP domains');