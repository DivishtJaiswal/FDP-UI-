# MNIST CNN Frontend

Frontend for the FastAPI MNIST CNN model deployed on Render.

Backend:
https://fdp-day-3.onrender.com

Prediction endpoint:
https://fdp-day-3.onrender.com/predict/

## Files

- index.html
- style.css
- script.js

## Run locally

Open `index.html` in a browser.

For a local web server:

```bash
python -m http.server 5500
```

Then open:

http://localhost:5500

## Deploy on Vercel

1. Create a new Vercel project.
2. Upload these three frontend files.
3. Deploy.
4. No backend code is required on Vercel.

The frontend sends the image as multipart/form-data using the field name `file`.

Expected API response:

{
  "prediction": 7,
  "confidence": 0.98
}
