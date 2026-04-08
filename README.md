# Dashboard Kokurikulum 2026

Sistem Pengurusan Data Kokurikulum Sekolah — boleh diakses oleh semua guru secara dalam talian.

## Ciri-ciri

- **556 pelajar** data dari Excel
- **Tapis** mengikut Tingkatan, Kelas, Jantina, Kelab & Persatuan, Sukan & Permainan, Badan Beruniform, Rumah Sukan
- **Cari** nama pelajar atau No IC
- **Susun** — klik mana-mana header lajur
- **Edit** — klik ikon pensil untuk edit inline
- **Padam** — dengan pengesahan
- **Tambah** — borang modal lengkap
- **Eksport CSV** — muat turun data yang ditapis
- **Reset** — pulihkan data asal dari Excel
- **Data dikongsi** — semua guru nampak data yang sama (disimpan di server)

## Pembangunan Tempatan

```bash
npm install
npm run dev
```

Buka http://localhost:3000

## Deploy ke Render

### Langkah 1: Push ke GitHub

```bash
git init
git add .
git commit -m "Initial commit - Dashboard Kokurikulum 2026"
git branch -M main
git remote add origin https://github.com/noreriffinnorazaman-rgb/dashboard-ko-2026.git
git push -u origin main
```

### Langkah 2: Deploy di Render

1. Pergi ke https://render.com dan sign in
2. Klik **New** → **Web Service**
3. Sambungkan repo GitHub anda
4. Tetapkan:
   - **Build Command**: `npm install && npm run build && cp -r data .next/standalone/ && cp -r .next/static .next/standalone/.next/static && cp -r public .next/standalone/public`
   - **Start Command**: `node .next/standalone/server.js`
   - **Environment**: Node
5. Tambah Environment Variables:
   - `PORT` = `3000`
   - `HOSTNAME` = `0.0.0.0`
6. Klik **Create Web Service**

Dalam beberapa minit, dashboard anda akan live di `https://dashboard-ko-2026.onrender.com`

## Teknologi

- Next.js 16 (App Router + API Routes)
- Tailwind CSS 4
- Lucide React Icons
- Data disimpan dalam fail JSON di server
