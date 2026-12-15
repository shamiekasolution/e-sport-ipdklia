E-SPORT IPD KLIA 2026 | V3
1. Cipta projek Supabase baharu. SQL Editor > New query > tampal setup.sql > Run (sekali sahaja).
2. Authentication > Users > Add user > Create user. Cipta e-mel dan kata laluan urusetia, sahkan e-mel. Matikan public signups jika tidak diperlukan.
3. SQL Editor: jalankan arahan berikut dengan e-mel sebenar:
insert into public.es_admins(user_id) select id from auth.users where email='YOUR_ADMIN_EMAIL';
4. Project Settings / Connect: salin Project URL dan publishable key (atau anon key) ke config.js. Jangan gunakan service_role atau secret key.
5. Upload fail HTML, CSS dan JS ke root repository GitHub. Settings > Pages > Deploy from a branch > main > /root > Save.
6. Buka URL GitHub Pages. admin.html ialah modul urusetia. Uji pendaftaran, semakan status, kuota, kelulusan dan akses tanpa login sebelum edar pautan.
Nota: pemain simpanan PUBG dan ML wajib diisi; FC DUO mempunyai dua pemain utama; kuota ialah bilangan penyertaan individu/pasukan termasuk menunggu, tidak termasuk ditolak. Kelayakan IPD KLIA disahkan melalui pengakuan dan semakan manual urusetia, bukan integrasi rekod PDRM. Kod semakan rawak perlu disimpan peserta. CSV boleh dibuka dalam Excel. Cetak melalui browser untuk PDF. Tiada logo rasmi disertakan. Tiada ujian integrasi Supabase sebenar dilakukan. Untuk pautan awam pertimbangkan CAPTCHA/rate limiting sebelum pelancaran.

Jika setup.sql V1 sudah dijalankan, gunakan upgrade-v1-v2.sql sahaja, bukan setup.sql sekali lagi. Rekod FC lama kekal sebagai SINGLE.

V3: Nama kumpulan wajib untuk kategori berpasukan. Tambah atau buang pemain terakhir secara dinamik sehingga bilangan wajib lengkap. Jika V2 telah dipasang, hanya ganti fail HTML/CSS/JS (kekalkan config.js); tiada migrasi SQL V3 diperlukan. Telefon ketua kumpulan sahaja dikumpulkan seperti V2.
