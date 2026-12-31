1. Pakai Hard Offset Shadow (Efek 3D Retro Tanpa Blur)

Di gdgocipb.com, tombol, badge, dan card tidak memakai border tipis biasa, melainkan bayangan padat tanpa blur (neo-brutalist).

Di project Anda: Card di Certificates.jsx dan Contact.jsx masih memakai border border-white/10 tipis sehingga terlihat datar.
Rekomendasi: Tambahkan shadow tegas seperti shadow-[4px_4px_0px_#5c33cc] (atau #7a57db / #000) pada card dan tombol CTA, lalu saat hover naik sedikit (hover:-translate-x-0.5 hover:-translate-y-0.5) dan saat diklik terasa "tertekan" (active:translate-x-1 active:translate-y-1 active:shadow-none).