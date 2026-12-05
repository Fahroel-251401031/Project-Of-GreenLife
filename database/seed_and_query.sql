insert into public.programs (name, description, icon)
select v.name, v.description, v.icon
from (values
  ('Penanaman Pohon', 'Menumbuhkan ruang hijau melalui penanaman dan perawatan pohon bersama masyarakat.', '🌳'),
  ('Bank Sampah',     'Memilah sampah dari rumah dan mengubah kebiasaan menjadi aksi yang berdampak.',      '♻️'),
  ('Clean Up Day',    'Membersihkan sungai, taman, dan lingkungan sekitar bersama para relawan.',            '🧤'),
  ('Edukasi',         'Belajar gaya hidup berkelanjutan melalui kelas, diskusi, dan kampanye.',               '📚')
) as v(name, description, icon)
where not exists (select 1 from public.programs p where p.name = v.name);


insert into public.activities (title, category, location, activity_date, description, image_path, status)
select v.title, v.category, v.location, v.activity_date::date, v.description, v.image_path, v.status
from (values
  ('Satu Bibit, Seribu Harapan',   'Penanaman Pohon', 'Taman Kota Medan',      '2026-10-18', 'Menanam bibit pohon peneduh dan belajar cara merawatnya bersama komunitas.',            '/images/satu-bibit.jpg',            'published'),
  ('Pilah Hari Ini',               'Bank Sampah',     'Medan Baru',            '2026-10-20', 'Mengenal pemilahan sampah rumah tangga dan pengelolaan yang bertanggung jawab.',        '/images/pilah-hari-ini.jpg',        'published'),
  ('Kelas Hidup Minim Sampah',     'Edukasi',         'Online',                '2026-10-22', 'Diskusi cara mengurangi plastik sekali pakai dalam kehidupan sehari-hari.',             '/images/kelas-hidup-minim.jpg',     'published'),
  ('Hijaukan Sekolah Kita',        'Penanaman Pohon', 'Medan Johor',           '2026-10-24', 'Aksi penanaman bersama siswa untuk menciptakan lingkungan sekolah lebih asri.',         '/images/hijaukan-sekolah.jpg',      'published'),
  ('Bersih Sungai Deli',           'Clean Up Day',    'Bantaran Sungai Deli',  '2026-10-25', 'Gerakan membersihkan sampah di sekitar sungai dengan prosedur keselamatan.',            '/images/bersih-sungai-deli.jpg',    'published'),
  ('Setor Sampah, Tebar Manfaat',  'Bank Sampah',     'Medan Petisah',         '2026-10-31', 'Mengumpulkan barang daur ulang sekaligus membangun kebiasaan memilah sampah.',          '/images/setor-sampah.jpg',          'published'),
  ('Taman Tanpa Sampah',           'Clean Up Day',    'Lapangan Merdeka',      '2026-11-01', 'Bergerak bersama menjaga area publik agar tetap nyaman dan bersih.',                    '/images/taman-tanpa-sampah.jpg',    'published'),
  ('Workshop Kompos Rumah',        'Edukasi',         'Medan Sunggal',         '2026-11-07', 'Praktik sederhana mengolah sampah organik menjadi kompos berguna.',                     '/images/workshop-kompos-rumah.jpg', 'published'),
  -- 2 kegiatan DEMO (bukan kegiatan nyata)
  ('[DEMO] Tanam Mangrove Belawan',     'Penanaman Pohon', 'Belawan',           '2026-12-12', 'Data demo untuk keperluan UAS. Bukan kegiatan nyata.', null, 'published'),
  ('[DEMO] Seminar Zero Waste Kampus',  'Edukasi',         'Kampus (Medan)',    '2026-12-19', 'Data demo untuk keperluan UAS. Bukan kegiatan nyata.', null, 'published')
) as v(title, category, location, activity_date, description, image_path, status)
where not exists (select 1 from public.activities a where a.title = v.title);


insert into public.volunteer_registrations
  (full_name, age, email, program_id, activity_id, status, created_at)
select
  (array['Andi Pratama','Siti Aisyah','Budi Santoso','Putri Maharani','Rizky Ramadhan',
         'Dewi Lestari','Fajar Nugroho','Nadia Safitri','Ahmad Fauzi','Rina Marlina',
         'Yoga Prasetyo','Citra Dewi','Dimas Saputra','Laila Hasibuan','Hendra Siregar',
         'Maya Sari','Eko Wijaya','Tiara Nasution','Bagas Simanjuntak','Indah Permata'])[(g-1) % 20 + 1],
  17 + (g * 7) % 28,
  'demo.relawan' || lpad(g::text, 2, '0') || '@example.com',
  pr.id,
  (select a.id from public.activities a
    where a.category = pr.name
    order by a.activity_date, a.title
    offset (g % 2) limit 1),
  case when t.ts >= timestamptz '2026-11-20 00:00:00+07' then 'pending'
       when g % 7 = 0 then 'rejected'
       else 'approved' end,
  t.ts
from generate_series(1, 50) as g
cross join lateral (
  select timestamptz '2026-09-10 08:00:00+07' + (g - 1) * interval '41 hours 30 minutes' as ts
) t
join public.programs pr
  on pr.name = (array['Penanaman Pohon','Bank Sampah','Clean Up Day','Edukasi'])[(g - 1) % 4 + 1];



select 'activities' as tabel, count(*) as jumlah from public.activities
union all select 'volunteer_registrations', count(*) from public.volunteer_registrations
union all select 'kategori_kegiatan', count(distinct category) from public.activities
union all select 'status_pendaftaran', count(distinct status) from public.volunteer_registrations;


-- Q1 [Overview] Total pendaftar relawan
-- Masalah: berapa banyak relawan yang sudah mendaftar ke GreenLife?
select count(*) as total_pendaftar
from public.volunteer_registrations;

-- Q2 [Overview] Total kegiatan dan jumlah kategori
-- Masalah: seberapa banyak kegiatan yang dikelola dan berapa kategorinya?
select count(*) as total_kegiatan,
       count(distinct category) as jumlah_kategori
from public.activities;

-- Q3 [Overview] Pendaftar bulan Desember 2026 dan persentasenya
-- Masalah: seberapa besar kontribusi bulan berjalan terhadap total pendaftar?
select count(*) as pendaftar_desember_2026,
       round(100.0 * count(*) / (select count(*) from public.volunteer_registrations), 1) as persen_dari_total
from public.volunteer_registrations
where created_at >= timestamptz '2026-12-01 00:00:00+07'
  and created_at <  timestamptz '2027-01-01 00:00:00+07';

-- Q4 [Trend] Jumlah pendaftar per bulan
-- Masalah: apakah minat bergabung naik atau turun dari bulan ke bulan?
select to_char(date_trunc('month', created_at), 'YYYY-MM') as bulan,
       count(*) as jumlah_pendaftar
from public.volunteer_registrations
group by date_trunc('month', created_at)
order by date_trunc('month', created_at);

-- Q5 [Category] Jumlah kegiatan per kategori
-- Masalah: kategori kegiatan mana yang paling banyak diselenggarakan?
select category as kategori,
       count(*) as jumlah_kegiatan
from public.activities
group by category
order by jumlah_kegiatan desc, category;

-- Q6 [Performance] Program paling diminati
-- Masalah: program mana yang paling banyak dipilih relawan?
select p.name as program,
       count(r.id) as jumlah_pendaftar,
       round(100.0 * count(r.id) / sum(count(r.id)) over (), 1) as persen
from public.programs p
left join public.volunteer_registrations r on r.program_id = p.id
group by p.name
order by jumlah_pendaftar desc, p.name;

-- Q7 [Status Operasional] 10 pendaftar terbaru yang masih berstatus pending
-- Masalah: pendaftar mana yang perlu segera ditindaklanjuti admin?
select r.full_name as nama,
       r.email,
       p.name as program,
       r.created_at as tanggal_daftar
from public.volunteer_registrations r
join public.programs p on p.id = r.program_id
where r.status = 'pending'
order by r.created_at desc
limit 10;

-- Q8 [Status] Distribusi status pendaftaran
-- Masalah: berapa pendaftar yang sudah diproses dan berapa yang masih menunggu?
select status,
       count(*) as jumlah,
       round(100.0 * count(*) / sum(count(*)) over (), 1) as persen
from public.volunteer_registrations
group by status
order by jumlah desc;

-- Q9 [Demografi] Pendaftar per program berdasarkan rentang usia
-- Masalah: kelompok usia mana yang dominan di tiap program?
select p.name as program,
       count(*) filter (where r.age < 20)               as usia_di_bawah_20,
       count(*) filter (where r.age between 20 and 29)  as usia_20_29,
       count(*) filter (where r.age >= 30)              as usia_30_ke_atas,
       round(avg(r.age), 1)                             as rata_rata_usia
from public.volunteer_registrations r
join public.programs p on p.id = r.program_id
group by p.name
order by p.name;

-- Q10 [Jadwal] Kegiatan mendatang (mulai 5 Desember 2026)
-- Masalah: kegiatan apa yang akan datang dan perlu disiapkan panitia?
select title as kegiatan,
       category as kategori,
       location as lokasi,
       activity_date as tanggal
from public.activities
where activity_date >= date '2026-12-05'
order by activity_date;

-- Q11 [Performance] Tingkat persetujuan per program (hanya yang sudah diproses)
-- Masalah: program mana yang pendaftarnya paling sering ditolak?
select p.name as program,
       count(*) filter (where r.status = 'approved') as disetujui,
       count(*) filter (where r.status = 'rejected') as ditolak,
       round(100.0 * count(*) filter (where r.status = 'approved')
             / nullif(count(*) filter (where r.status in ('approved','rejected')), 0), 1) as persen_disetujui
from public.programs p
left join public.volunteer_registrations r on r.program_id = p.id
group by p.name
order by persen_disetujui desc nulls last;