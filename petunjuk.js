/* ====== Petunjuk Penggunaan Kalkulator Probstat ====== */
(function () {
  const htm = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const daftarSolver = typeof SOLVERS !== 'undefined' ? SOLVERS : [];
  const jumlahJenis = daftarSolver.length || 7;

  // 1. Tombol Aksi di Hero Kalkulator
  const heroTeks = document.querySelector('#viewK .hero-teks');
  if (heroTeks) {
    heroTeks.insertAdjacentHTML('beforeend', `
      <div class="hero-aksi">
        <a class="btn-panduan" href="#panduan-kalkulator">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          Petunjuk Penggunaan
        </a>
        <button type="button" class="btn-panduan btn-panduan-sekunder" id="btnModalPanduan">
          Ringkasan Format Input
        </button>
      </div>
    `);
  }

  // 2. Panduan Singkat (Collapsible) di atas area kalkulator
  const slotSingkat = document.getElementById('slotPanduanSingkat');
  if (slotSingkat) {
    slotSingkat.innerHTML = `
      <div class="wadah panduan-singkat-wrap">
        <details class="soal">
          <summary>
            <div>
              <span class="tag b2">Panduan Singkat</span>
              <p class="teks" style="font-family: var(--ui); font-size: 0.98rem;">Klik untuk melihat petunjuk singkat penggunaan kalkulator</p>
            </div>
          </summary>
          <div class="solusi">
            <ol class="langkah">
              <li><h3>Pilih jenis soal</h3><p>Klik salah satu dari ${jumlahJenis} topik pada menu navigasi sesuai bab materi Anda.</p></li>
              <li><h3>Masukkan nilai</h3><p>Isi parameter soal. Pisahkan deret data dengan spasi atau koma, dan gunakan titik (.) untuk desimal pada deret data.</p></li>
              <li><h3>Hitung atau coba contoh</h3><p>Tekan tombol "Hitung" untuk melihat jawaban dan langkahnya, atau tekan "Isi contoh" untuk simulasi otomatis.</p></li>
            </ol>
          </div>
        </details>
      </div>
    `;
  }

  // 3. Panduan Lengkap & Tab Bab Dinamis di bawah Kalkulator
  const viewK = document.getElementById('viewK');
  if (viewK) {
    viewK.insertAdjacentHTML('beforeend', `
      <section class="wadah panduan-wrap" id="panduan-kalkulator" aria-label="Petunjuk penggunaan kalkulator">
        <div class="panduan-kartu">
          <div class="panduan-kepala">
            <span class="panduan-tag">Panduan Pengguna</span>
            <h2>Petunjuk Penggunaan Kalkulator Probstat</h2>
            <p>Ikuti empat langkah berikut untuk menghitung soal probabilitas dan statistika lengkap dengan rumus dan tahapan substitusinya.</p>
          </div>

          <div class="panduan-grid">
            <article class="langkah-kartu">
              <span class="langkah-no">1</span>
              <h3>Pilih Jenis Kalkulator</h3>
              <p>Klik salah satu dari ${jumlahJenis} topik perhitungan pada panel navigasi sesuai bab materi soal Anda.</p>
            </article>
            <article class="langkah-kartu">
              <span class="langkah-no">2</span>
              <h3>Masukkan Parameter Soal</h3>
              <p>Baca keterangan singkat di bawah judul kalkulator, lalu ketikkan nilai yang diketahui pada setiap kolom input.</p>
            </article>
            <article class="langkah-kartu">
              <span class="langkah-no">3</span>
              <h3>Gunakan Tombol Aksi</h3>
              <p>Tekan <b>Hitung</b> untuk memproses hasil, <b>Isi contoh</b> untuk simulasi data otomatis, atau <b>Kosongkan</b> untuk mereset formulir.</p>
            </article>
            <article class="langkah-kartu">
              <span class="langkah-no">4</span>
              <h3>Pelajari Langkah &amp; Hasil</h3>
              <p>Lihat nilai akhir pada kotak gelap <b>Jawaban</b> (dapat disalin dengan tombol <b>Salin</b>), lalu ikuti linimasa <b>Langkah-langkah</b> di bawahnya.</p>
            </article>
          </div>

          <div class="aturan-box">
            <h3>Aturan Penulisan Angka &amp; Validasi Input</h3>
            <ul class="aturan-list">
              <li><b>Tanda Desimal:</b> Pada kolom angka tunggal dapat menggunakan titik (<code>.</code>) atau koma (<code>,</code>). Khusus pada kolom deret data mentah, gunakan titik (<code>.</code>) untuk desimal.</li>
              <li><b>Pemisah Deret Data:</b> Pada menu <i>Statistika deskriptif</i> dan <i>Regresi linear</i>, pisahkan setiap angka dengan spasi, koma, titik koma, atau baris baru (<i>Enter</i>).</li>
              <li><b>Batas Nilai Peluang:</b> Nilai peluang seperti <code>P(A)</code>, <code>P(B)</code>, dan <code>p</code> harus berada di antara <code>0</code> hingga <code>1</code>, dengan <code>P(A ∩ B)</code> tidak melebihi <code>P(A)</code> maupun <code>P(B)</code>.</li>
              <li><b>Fitur Terintegrasi:</b> Gunakan menu <b>Tanya soal</b> untuk menyelesaikan soal cerita otomatis, atau buka pembahasan di <b>Contoh soal</b> lalu klik <b>Cek di kalkulator</b>.</li>
            </ul>
          </div>

          <div class="bab-panduan">
            <h3>Panduan Memilih Kalkulator Berdasarkan Bab</h3>
            <div class="bab-tabs" id="tabPanduanBab" role="tablist"></div>
            <div class="bab-detail" id="isiPanduanBab" role="tabpanel"></div>
          </div>
        </div>
      </section>
    `);

    const grupBab = [...new Set(daftarSolver.map(s => s.g))];
    const tabWrap = document.getElementById('tabPanduanBab');
    const isiWrap = document.getElementById('isiPanduanBab');
    let aktifBab = 0;

    function renderBab() {
      if (!grupBab.length) return;
      tabWrap.innerHTML = grupBab.map((bab, idx) =>
        `<button type="button" role="tab" aria-selected="${idx === aktifBab}" data-idx="${idx}">${htm(bab)}</button>`
      ).join('');

      const itemBab = daftarSolver.filter(s => s.g === grupBab[aktifBab]);
      isiWrap.innerHTML = itemBab.map(s => `
        <div class="bab-item">
          <div>
            <b>${htm(s.t)}</b>
            <span>${htm(s.info)}</span>
          </div>
          <a href="#${s.id}">Gunakan kalkulator →</a>
        </div>
      `).join('');
    }

    tabWrap.addEventListener('click', e => {
      const btn = e.target.closest('button[data-idx]');
      if (!btn) return;
      aktifBab = Number(btn.dataset.idx);
      renderBab();
    });

    renderBab();
  }

  // 4. Modal Ringkasan Format & Footer
  document.body.insertAdjacentHTML('beforeend', `
    <dialog class="modal-panduan" id="modalPanduan">
      <div class="modal-isi">
        <div class="modal-atas">
          <h3>Ringkasan Cepat Format Input</h3>
          <button type="button" class="modal-tutup" id="tutupModalPanduan" aria-label="Tutup">&times;</button>
        </div>
        <ul class="aturan-list">
          <li><b>Data deret (Statistika &amp; Regresi):</b> Pisahkan dengan spasi atau koma, contoh: <code>60 72 75 80.5 90</code>.</li>
          <li><b>Regresi linear:</b> Pastikan jumlah data pada kolom <code>X</code> dan <code>Y</code> sama (minimal 3 pasang data).</li>
          <li><b>Distribusi normal:</b> Jika memilih <code>P(a &lt; X &lt; b)</code>, pastikan nilai <code>b</code> lebih besar dari <code>a</code>.</li>
          <li><b>Uji hipotesis &amp; Interval kepercayaan:</b> Pilih <code>z</code> jika σ populasi diketahui, atau pilih <code>t</code> jika memakai simpangan baku sampel <code>s</code>.</li>
        </ul>
      </div>
    </dialog>

    <footer class="kaki">
      <div class="wadah kaki-dalam">
        <div><b>Probstat</b> — Kalkulator Probabilitas &amp; Statistika Interaktif</div>
        <div>Dilengkapi rumus, substitusi langkah demi langkah, bank soal, dan asisten soal cerita.</div>
      </div>
    </footer>
  `);

  const modal = document.getElementById('modalPanduan');
  const btnBuka = document.getElementById('btnModalPanduan');
  const btnTutup = document.getElementById('tutupModalPanduan');

  if (modal && btnBuka && btnTutup) {
    btnBuka.addEventListener('click', () => modal.showModal());
    btnTutup.addEventListener('click', () => modal.close());
    modal.addEventListener('click', e => {
      if (e.target === modal) modal.close();
    });
  }
})();