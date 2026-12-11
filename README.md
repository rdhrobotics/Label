# GlobalShip — International Shipping Label Generator

A simple, professional international shipping & customs label generator built with **Node.js (Vite + React)**. Exports exact-sized **PDF** labels directly in the browser and is ready to host for free on **GitHub Pages** (100% static build, no backend server required).

## Features

- **Sender & Receiver Details**: Name/Company, Phone Number, Country, and Address (with one-click Sender/Receiver swap).
- **Itemized Product & Customs Table**: Add/remove multiple items with **Product Name**, **Nos (Quantity)**, **Price**, **HSN Code**, and **Description**, plus automatic totals and currency selection.
- **3 Professional Label Templates**:
  1. **Classic Waybill**: High-contrast CN23 monochrome thermal & air waybill layout.
  2. **Express Courier**: Modern navy & amber priority courier layout with sender/receiver cards.
  3. **Minimalist Commercial**: Crisp editorial packing & commercial dispatch grid.
- **Live Barcode & QR Code**: Auto-generated Code128 AWB barcode and QR payload.
- **Export to PDF & Print**: Download exact-dimension PDFs (`4 × 6 in`, `A5`, or `A4`) or print directly.
- **Auto-Save**: Drafts are preserved in `localStorage`.

## Run Locally (Node.js)

```bash
npm install
npm run dev
```

Build the static production bundle into `dist/`:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Host on GitHub Pages

This project includes a ready-to-use GitHub Actions workflow at `.github/workflows/deploy.yml` and `base: './'` in `vite.config.js`:

1. Create a repository on GitHub and push this code to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: International Label Generator"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. Open your repository on GitHub → **Settings** → **Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. The workflow will automatically run `npm ci && npm run build` and publish `dist/` to `https://<your-username>.github.io/<your-repo>/`.
