/* ===== VIEWS: cadangan konten halaman untuk navigasi tanpa refresh di mode file:// ===== */
window.PAGE_VIEWS = {
  home: {
    page: 'home',
    title: 'Home — Blessing K. Zandroto',
    styles: ['css/style.css', 'css/home.css'],
    space: `<div class="space-bg" aria-hidden="true"><div class="orb o1"></div><div class="orb o2"></div><div class="stars" id="stars"></div><div class="planet p1"></div><div class="planet p2"></div><div class="planet p3"></div></div>`,
    main: `<section class="hero-section">
      <div class="wrap hero">
        <div>
          <p class="hello">HI, i'm</p>
          <h1>Blessing K. Zandroto</h1>
          <div class="role fx" style="--d:.9" id="role"></div>
          <p class="lead fx" style="--d:1.05">Saya membangun produk digital yang rapi, cepat, dan nyaman dipakai. Lihat karya dan perjalanan saya.</p>
          <div class="cta fx" style="--d:1.2">
            <a class="btn fill" href="project.html">Lihat Project</a>
            <a class="btn line" href="contact.html">Hubungi Saya</a>
          </div>
        </div>
        <div class="visual" aria-hidden="true">
          <div class="ring r2"></div>
          <div class="ring r1"></div>
          <div class="avatar"><img src="img/me.png" alt="Avatar"></div>
          <span class="badge b1">HTML</span><span class="badge b2">CSS</span><span class="badge b3">JavaScript</span>
        </div>
      </div>
      <div class="scroll-hint" aria-hidden="true"></div>
    </section>
    <section class="quick">
      <div class="wrap">
        <h2 class="rv">Jelajahi</h2>
        <div class="qgrid">
          <a class="q rv" href="profile.html"><h3>My Profile</h3><p>Tentang saya dan keahlian.</p></a>
          <a class="q rv" href="certificate.html"><h3>Certificate</h3><p>Sertifikat dan pelatihan.</p></a>
          <a class="q rv" href="project.html"><h3>Project</h3><p>Karya yang pernah dibuat.</p></a>
          <a class="q rv" href="album.html"><h3>Album</h3><p>Dokumentasi kegiatan.</p></a>
        </div>
      </div>
    </section>`
  },
  profile: {
    page: 'profile',
    title: 'My Profile — Blessing',
    styles: ['css/style.css', 'css/pages.css'],
    space: '',
    main: `<div class="wrap page-head"><h2 class="rv">My Profile</h2><p class="sub rv">Sedikit tentang siapa saya dan apa yang saya kuasai.</p></div>
<section class="section"><div class="wrap about">
  <div class="profile-card rv">
    <div class="profile-frame">
      <div class="profile-photo"><img src="img/me.png" alt="Blessing K. Zandroto" onerror="this.style.display='none'"></div>
    </div>
    <h3 class="profile-name">Blessing K. Zandroto</h3>
    <span class="profile-role">Web Developer · UI/UX Designer</span>
    <p class="profile-bio">Saya seorang mahasiswa/profesional yang berfokus pada pengembangan web dan desain antarmuka. Saya suka mengubah ide menjadi tampilan yang jelas dan mudah digunakan. Ganti paragraf ini dengan cerita singkat tentang dirimu.</p>
  </div>
  <div class="profile-details rv">
    <div class="facts">
      <div class="fact"><b data-count="3">0</b><small>Tahun belajar</small></div>
      <div class="fact"><b data-count="12">0</b><small>Project selesai</small></div>
      <div class="fact"><b data-count="6">0</b><small>Sertifikat</small></div>
      <div class="fact"><b data-count="5">0</b><small>Klien / tim</small></div>
    </div>
    <div class="skills-card">
      <h3>Keahlian</h3>
      <div class="skill"><div><span>HTML &amp; CSS</span><span>90%</span></div><div class="bar"><i data-w="90"></i></div></div>
      <div class="skill"><div><span>JavaScript</span><span>80%</span></div><div class="bar"><i data-w="80"></i></div></div>
      <div class="skill"><div><span>UI / UX Design</span><span>75%</span></div><div class="bar"><i data-w="75"></i></div></div>
      <div class="skill"><div><span>Database &amp; API</span><span>65%</span></div><div class="bar"><i data-w="65"></i></div></div>
    </div>
  </div>
</div></section>`
  },
  certificate: {
    page: 'certificate',
    title: 'Certificate — Blessing',
    styles: ['css/style.css', 'css/pages.css'],
    space: '',
    main: `<div class="wrap page-head"><h2 class="rv">Certificate</h2><p class="sub rv">Sertifikat dan pelatihan yang sudah saya selesaikan.</p></div>
<section class="section"><div class="wrap grid">
  <article class="card rv" data-preview="cert" data-desc="Sertifikat kelulusan pelatihan dasar pengembangan web yang mencakup struktur HTML semantik, layout CSS modern (Flexbox &amp; Grid), serta dasar desain responsif."><div class="thumb" style="--c1:#1d4ed8;--c2:#60a5fa"><img src="" alt="Web Development Dasar" onerror="this.style.display='none'">Web</div><div class="body"><div class="meta">2025</div><h3>Web Development Dasar</h3><p>Diterbitkan oleh Nama Lembaga.</p><button class="preview-btn" type="button"><svg viewBox="0 0 24 24"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>Preview Gambar</button></div></article>
  <article class="card rv" data-preview="cert" data-desc="Sertifikat kompetensi fundamental desain antarmuka dan pengalaman pengguna, meliputi riset pengguna, wireframing, hierarki visual, serta prototipe interaktif."><div class="thumb" style="--c1:#0f3a8a;--c2:#3b82f6"><img src="" alt="UI/UX Design Fundamentals" onerror="this.style.display='none'">UI</div><div class="body"><div class="meta">2025</div><h3>UI/UX Design Fundamentals</h3><p>Diterbitkan oleh Nama Lembaga.</p><button class="preview-btn" type="button"><svg viewBox="0 0 24 24"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>Preview Gambar</button></div></article>
  <article class="card rv" data-preview="cert" data-desc="Sertifikat pelatihan JavaScript tingkat menengah yang membahas manipulasi DOM, pemrograman asinkron (Fetch API &amp; Promise), serta pengelolaan state aplikasi."><div class="thumb" style="--c1:#2563eb;--c2:#93c5fd"><img src="" alt="JavaScript Intermediate" onerror="this.style.display='none'">JS</div><div class="body"><div class="meta">2024</div><h3>JavaScript Intermediate</h3><p>Diterbitkan oleh Nama Lembaga.</p><button class="preview-btn" type="button"><svg viewBox="0 0 24 24"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>Preview Gambar</button></div></article>
</div></section>
<div class="lb" id="cert-lb"><button class="lb-close" aria-label="Tutup">✕</button><div class="modal-box"><div class="modal-media"></div><div class="modal-body"><span class="modal-cat"></span><h3></h3><p></p></div></div></div>`
  },
  project: {
    page: 'project',
    title: 'Project — Blessing',
    styles: ['css/style.css', 'css/pages.css'],
    space: '',
    main: `<div class="wrap page-head"><h2 class="rv">Project</h2><p class="sub rv">Pilihan karya yang pernah saya kerjakan.</p></div>
<section class="section"><div class="wrap">
  <div class="filters rv">
    <button class="chip on" data-f="all">Semua</button><button class="chip" data-f="web">Website</button>
    <button class="chip" data-f="app">Aplikasi</button><button class="chip" data-f="design">Desain</button>
  </div>
  <div class="grid" id="projects">
    <article class="card rv" data-c="web" data-preview="project" data-desc="Website toko online untuk UMKM yang dilengkapi katalog produk interaktif, filter kategori, pencarian cepat, serta fitur keranjang belanja dengan perhitungan total otomatis dan ringkasan pesanan."><div class="thumb" style="--c1:#1e40af;--c2:#60a5fa"><img src="" alt="Toko Online UMKM" onerror="this.style.display='none'">Toko Online</div><div class="body"><h3>Toko Online UMKM</h3><p>Website katalog produk dengan keranjang belanja.</p><div class="tags"><span>HTML</span><span>CSS</span><span>JS</span></div><button class="preview-btn" type="button"><svg viewBox="0 0 24 24"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>Preview &amp; Detail</button></div></article>
    <article class="card rv" data-c="app" data-preview="project" data-desc="Aplikasi manajemen tugas harian berbasis React yang mendukung pembuatan daftar prioritas, pengingat tenggat waktu, status progres tugas, dan sinkronisasi data secara real-time melalui REST API."><div class="thumb" style="--c1:#0b2a6b;--c2:#3b82f6"><img src="" alt="Aplikasi Catatan Tugas" onerror="this.style.display='none'">Task App</div><div class="body"><h3>Aplikasi Catatan Tugas</h3><p>Pengatur tugas harian dengan pengingat.</p><div class="tags"><span>React</span><span>API</span></div><button class="preview-btn" type="button"><svg viewBox="0 0 24 24"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>Preview &amp; Detail</button></div></article>
    <article class="card rv" data-c="design" data-preview="project" data-desc="Prototipe desain antarmuka aplikasi mobile layanan kesehatan di Figma, mencakup alur pendaftaran pasien, jadwal konsultasi dokter, rekam medis ringkas, serta sistem komponen UI yang konsisten."><div class="thumb" style="--c1:#2563eb;--c2:#bfdbfe"><img src="" alt="Desain Aplikasi Mobile" onerror="this.style.display='none'">Mobile UI</div><div class="body"><h3>Desain Aplikasi Mobile</h3><p>Prototipe antarmuka layanan kesehatan.</p><div class="tags"><span>Figma</span><span>Prototype</span></div><button class="preview-btn" type="button"><svg viewBox="0 0 24 24"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>Preview &amp; Detail</button></div></article>
    <article class="card rv" data-c="web" data-preview="project" data-desc="Landing page responsif untuk acara kampus yang menampilkan jadwal pembicara, hitung mundur waktu acara, galeri dokumentasi, dan formulir pendaftaran peserta dengan animasi scroll yang halus."><div class="thumb" style="--c1:#172554;--c2:#2563eb"><img src="" alt="Landing Page Event" onerror="this.style.display='none'">Landing</div><div class="body"><h3>Landing Page Event</h3><p>Halaman pendaftaran acara kampus.</p><div class="tags"><span>HTML</span><span>Animasi</span></div><button class="preview-btn" type="button"><svg viewBox="0 0 24 24"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>Preview &amp; Detail</button></div></article>
  </div>
</div></section>
<div class="lb" id="proj-lb"><button class="lb-close" aria-label="Tutup">✕</button><div class="modal-box"><div class="modal-media"></div><div class="modal-body"><span class="modal-cat"></span><h3></h3><p></p><div class="tags"></div></div></div></div>`
  },
  album: {
    page: 'album',
    title: 'Album — Blessing',
    styles: ['css/style.css', 'css/pages.css'],
    space: '',
    main: `<div class="wrap page-head"><h2 class="rv">Album</h2><p class="sub rv">Momen dan dokumentasi kegiatan. Klik foto untuk memperbesar.</p></div>
<section class="section"><div class="wrap album">
  <div class="pic rv" style="--c1:#1d4ed8;--c2:#93c5fd;height:230px" data-t="Gambar lari"><img src="img/gambar lari.jpg" alt="Gambar lari" onerror="this.style.display='none'"><span>Runn</span></div>
  <div class="pic rv" style="--c1:#0f2a6b;--c2:#3b82f6;height:310px" data-t="Paskibra"><img src="img/paskas.jpeg" alt="Paskibra" onerror="this.style.display='none'"><span>Paskibra</span></div>
  <div class="pic rv" style="--c1:#2563eb;--c2:#bfdbfe;height:200px" data-t="Presentasi Project"><img src="" alt="Presentasi Project" onerror="this.style.display='none'"><span>Presentasi Project</span></div>
  <div class="pic rv" style="--c1:#1e3a8a;--c2:#60a5fa;height:280px" data-t="Kerja Tim"><img src="" alt="Kerja Tim" onerror="this.style.display='none'"><span>Kerja Tim</span></div>
  <div class="pic rv" style="--c1:#3b82f6;--c2:#dbeafe;height:220px" data-t="Kegiatan Kampus"><img src="" alt="Kegiatan Kampus" onerror="this.style.display='none'"><span>Kegiatan Kampus</span></div>
  <div class="pic rv" style="--c1:#0b1f55;--c2:#2563eb;height:260px" data-t="Lomba Coding"><img src="" alt="Lomba Coding" onerror="this.style.display='none'"><span>Lomba Coding</span></div>
</div></section>
<div class="lb" id="lb"><button aria-label="Tutup">✕</button><div class="big" id="big"></div></div>`
  },
  contact: {
    page: 'contact',
    title: 'Contact — Blessing',
    styles: ['css/style.css', 'css/pages.css'],
    space: '',
    main: `<div class="wrap page-head"><h2 class="rv">Contact</h2><p class="sub rv">Punya ide atau tawaran kerja sama? Kirim pesan, saya balas secepatnya.</p></div>
<section class="section"><div class="wrap contact">
  <div class="info rv">
    <p><b>Email</b>blessingzand.@gmail.com</p><p><b>WhatsApp</b>+62 822-1058-7054</p>
    <p><b>Lokasi</b>Nias, Sumatera Utara, Indonesia</p><p><b>Media sosial</b></p>
    <div class="social-links" aria-label="Media sosial">
      <a class="social-btn wa" href="https://wa.me/6282210587054?s=t" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="WhatsApp"><svg viewBox="0 0 24 24"><path d="M12.04 2a9.93 9.93 0 0 0-8.46 15.17L2 22l4.97-1.55A9.94 9.94 0 1 0 12.04 2m0 18.17a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-2.95.92.94-2.87-.2-.3A8.22 8.22 0 1 1 12.04 20.17m4.51-6.16c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.12-.17.25-.64.8-.79.97-.14.17-.29.19-.54.06a6.74 6.74 0 0 1-1.99-1.23 7.45 7.45 0 0 1-1.38-1.71c-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.31-.23.25-.86.84-.86 2.04s.88 2.37 1 2.53c.12.17 1.73 2.64 4.19 3.7.59.25 1.04.4 1.4.51.59.19 1.12.16 1.54.1.47-.07 1.46-.6 1.67-1.17.2-.58.2-1.07.14-1.17-.06-.1-.23-.16-.47-.29"/></svg></a>
      <a class="social-btn ig" href="https://www.instagram.com/blessingznd_?avpt=MTJtdjN6ZWc5dnRudQ==" target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram"><svg viewBox="0 0 24 24"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3"/></svg></a>
      <a class="social-btn fb" href="https://www.facebook.com/share/1FGtKithmP/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" title="Facebook"><svg viewBox="0 0 24 24"><path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02"/></svg></a>
    </div>
  </div>
  <form class="rv" id="form">
    <div class="f"><input id="n" placeholder=" " required><label for="n">Nama</label></div>
    <div class="f"><input id="e" type="email" placeholder=" " required><label for="e">Email</label></div>
    <div class="f"><textarea id="m" rows="4" placeholder=" " required></textarea><label for="m">Pesan</label></div>
    <button class="btn fill" type="submit">Kirim pesan</button>
  </form>
</div></section>
<div class="toast" id="toast" role="status"></div>`
  }
};
