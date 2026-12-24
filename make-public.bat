@echo off
echo Making GCP bucket public...

echo.
echo 1. Making bucket publicly readable...
gsutil iam ch allUsers:objectViewer gs://acmevoice-website-assets

echo.
echo 2. Setting uniform bucket-level access...
gsutil uniformbucketlevelaccess set on gs://acmevoice-website-assets

echo.
echo 3. Uploading files with public-read access...
gsutil -m cp -r public/integrations gs://acmevoice-website-assets/ -a public-read
gsutil -m cp -r public/images gs://acmevoice-website-assets/ -a public-read
gsutil -m cp -r public/audios gs://acmevoice-website-assets/ -a public-read

echo.
echo Done! Your bucket is now public and files are uploaded.
echo Test URL: https://storage.googleapis.com/acmevoice-website-assets/integrations/whatsapp.png

pause