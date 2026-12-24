#!/bin/bash

echo "=== Making GCP Bucket Public ==="
echo ""

echo "1. Make bucket publicly readable:"
echo "gsutil iam ch allUsers:objectViewer gs://acmevoice-website-assets"
echo ""

echo "2. Set uniform bucket-level access:"
echo "gsutil uniformbucketlevelaccess set on gs://acmevoice-website-assets"
echo ""

echo "3. Upload files with public-read ACL:"
echo "gsutil -m cp -r -a public-read public/* gs://acmevoice-website-assets/"
echo ""

echo "4. Verify bucket is public:"
echo "gsutil iam get gs://acmevoice-website-assets"
echo ""

echo "=== Alternative: Upload with public access ==="
echo "gsutil -m cp -r public/audios gs://acmevoice-website-assets/ -a public-read"
echo "gsutil -m cp -r public/images gs://acmevoice-website-assets/ -a public-read"
echo "gsutil -m cp -r public/integrations gs://acmevoice-website-assets/ -a public-read"
echo "gsutil cp public/*.png public/*.svg gs://acmevoice-website-assets/ -a public-read"