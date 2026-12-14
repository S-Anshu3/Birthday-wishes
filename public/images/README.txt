HOW TO ADD SHARED PHOTOS FOR YOUR GIRLFRIEND
============================================

1. Copy your real photos (.jpg, .jpeg, .png, or .webp) into this folder:
   public/images/

2. For example, name them:
   - public/images/photo-1.jpg
   - public/images/photo-2.jpg
   - public/images/final-photo.jpg

3. Update the image paths in:
   src/data/defaultContent.js

   Example:
   image: 'images/photo-1.jpg'

4. Commit and push to GitHub. GitHub Pages will serve these photos to
   anyone who opens your website link!

IMPORTANT NOTE:
Photos uploaded inside the website's Admin Panel or Memories page are
saved in IndexedDB in THAT browser only (they are private to that device
and do not sync to other devices). Always put photos in public/images/
when you want your girlfriend to see them on her phone!
