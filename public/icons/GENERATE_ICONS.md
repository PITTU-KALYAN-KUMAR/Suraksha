# Icon Generation Script

To create proper PWA icons, you can use one of these methods:

## Option 1: Online Tool (Recommended)
1. Go to https://realfavicongenerator.net/
2. Upload the `icon.svg` file
3. Download the generated icons
4. Replace the files in this directory

## Option 2: Command Line (if you have ImageMagick)
```bash
# Convert SVG to various PNG sizes
magick icon.svg -resize 72x72 icon-72x72.png
magick icon.svg -resize 96x96 icon-96x96.png
magick icon.svg -resize 128x128 icon-128x128.png
magick icon.svg -resize 144x144 icon-144x144.png
magick icon.svg -resize 152x152 icon-152x152.png
magick icon.svg -resize 192x192 icon-192x192.png
magick icon.svg -resize 384x384 icon-384x384.png
magick icon.svg -resize 512x512 icon-512x512.png
```

## Option 3: Figma/Design Tool
1. Import the SVG into Figma
2. Export as PNG in required sizes
3. Save to this directory

## Temporary Solution
The manifest currently uses the SVG icon which works for most browsers.
For production, generate proper PNG icons for better compatibility.