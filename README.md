# Studio 6 Media

Website for Studio 6 Media, a recording studio in Accra, Ghana.
Artists record live sessions at the studio. The sessions are filmed
and published on the Studio 6 TV channel on YouTube:
https://www.youtube.com/@studio6media

## Pages

- `index.html` - home page. Hero slideshow, artist portrait rows, about, social feed, contact form, footer.
- `artists.html` - all 26 artists who have recorded at the studio.
- `videos.html` - the session videos. Each card links to YouTube.
- `about.html` - about the studio, with photos of the work.
- `contact.html` - contact form and visit details.

## Structure

```
studio_6_media/
  index.html
  artists.html
  videos.html
  about.html
  contact.html
  css/
    style.css
  js/
    app.js
  assets/
    artists/        session photos, one per artist
    better/         ay-poyoo.jpg, the searched portrait used for Ay Poyoo
    work/           work photos for the about sections (see below)
    studio6-logo.png
    studio6-banner.jpg
```

Open `index.html` in a browser to view the site. No build step and
no server are required.

## Work photos still to add

The about sections use four photos of the studio at work:

- `assets/work/work-1.jpg` - editing a session in the red-lit room
- `assets/work/work-2.jpg` - cameraman at work on a shoot
- `assets/work/work-3.jpg` - camera crane on an outdoor shoot
- `assets/work/work-4.jpg` - team meeting in the studio

Copy the four original photo files into `assets/work/` with those
names. The pages already point to them.

## Publish to GitHub

From this folder:

```
git init
git add .
git commit -m "Studio 6 Media website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/studio_6_media.git
git push -u origin main
```

## Facts used on the site

- Address: 10 White Stone St, Accra (inside North Star Academy School)
- Phone: 054 596 4734
- Hours: open until 12 midnight
- YouTube: https://www.youtube.com/@studio6media (Studio 6 TV, 106 subscribers, 42 videos at the time of writing)
