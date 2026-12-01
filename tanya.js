/* ====== TAMPILAN TANYA SOAL (tanya.js) ====== */
document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('tanyaApp');
  if (!container) return;

  const htm = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

  container.innerHTML = `
    <div class="tanya-form">
      <label for="inputSoalCerita" class="lebar">
        Tuliskan atau tempelkan soal cerita di sini
        <textarea id="inputSoalCerita" rows="4" placeholder="Contoh: Dari 12 siswa akan dipilih 4 orang untuk pengurus kelas. Berapa banyak cara memilihnya?"></textarea>
      </label>

      <div class="tanya-chips-wrap">
        <span class="tanya-chips-label">Contoh soal siap coba:</span>
        <div class="tanya-chips">
          <button type="button" class="btn-chip" data-q="Dari 10 orang mahasiswa akan dipilih 3 orang sebagai delegasi. Berapa banyak cara memilihnya?">Kombinasi</button>
          <button type="button" class="btn-chip" data-q="Sebuah koin dilempar sebanyak 10 kali dengan peluang muncul gambar 0.3. Berapa peluang muncul tepat 4 gambar?">Binomial</button>
          <button type="button" class="btn-chip" data-q="Nilai tes berdistribusi normal dengan rata-rata 70 dan simpangan baku 10. Tentukan peluang nilai lebih dari 85!">Normal</button>
          <button type="button" class="btn-chip" data-q="Data nilai: 60, 72, 75, 75, 80, 83, 85, 90, 95. Hitung rata-rata, median, dan simpangan bakunya!">Deskriptif</button>
        </div>
      </div>

      <div class="aksi">
        <button type="button" id="btnJawabSoal" class="utama">Jawab Soal Ini</button>
        <button type="button" id="btnResetTanya">Kosongkan</button>
      </div>

      <div id="wadahHasilSoal" aria-live="polite"></div>
    </div>
  `;

  const inputSoal = document.getElementById('inputSoalCerita');
  const btnJawab = document.getElementById('btnJawabSoal');
  const btnReset = document.getElementById('btnResetTanya');
  const hasilBox = document.getElementById('wadahHasilSoal');

  container.querySelectorAll('.btn-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      inputSoal.value = btn.dataset.q;
      eksekusi();
    });
  });

  btnJawab.addEventListener('click', eksekusi);
  btnReset.addEventListener('click', () => {
    inputSoal.value = '';
    hasilBox.innerHTML = '';
  });

  function eksekusi() {
    hasilBox.innerHTML = '';
    try {
      const res = PenjawabSoal.jawab(inputSoal.value);
      tampilkanJawaban(res);
    } catch (err) {
      hasilBox.innerHTML = `<div class="galat" role="alert"><strong>Belum bisa dijawab:</strong> ${htm(err.message)}</div>`;
    }
  }

  function tampilkanJawaban({ solver, hasil }) {
    hasilBox.innerHTML = `
      <div class="tanya-hasil">
        <span class="tanya-topik">${htm(solver.g)} · ${htm(solver.t)}</span>
        <div class="jawaban" style="margin-top: 0.6rem;">
          <div class="jawaban-kepala"><h3>Hasil Akhir</h3></div>
          <dl>
            ${hasil.ans.map(([label, nilai]) => `<dt>${htm(label)}</dt><dd>${htm(nilai)}</dd>`).join('')}
          </dl>
        </div>
        <ol class="langkah">
          ${hasil.steps.map(step => `
            <li>
              <h3>${htm(step.h)}</h3>
              ${step.l.map(line => `<p>${htm(line)}</p>`).join('')}
            </li>
          `).join('')}
        </ol>
      </div>
    `;
  }
});