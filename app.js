async function dapatkanDataUser() {
  const container = document.getElementById('user-container');
  const template = document.getElementById('user-card-template');
  try {
    const respon = await fetch('https://jsonplaceholder.typicode.com/users');
    const listUser = await respon.json(); 
    // Bersihkan kontainer (menghapus loading spinner)
    container.innerHTML = '';
    listUser.forEach(user => {
      // 1. Ambil "cetakan" dari HTML
      const clone = template.content.cloneNode(true);
      // 2. Isi data ke dalam cetakan tersebut
      const img = clone.querySelector('.card-img');
      img.src = `https://ui-avatars.com/api/?name=${user.name}&background=random`;
      img.alt = user.name;
      clone.querySelector('.card-name').textContent = user.name;
      clone.querySelector('.card-meta').textContent = `ID: #${user.id} | @${user.username}`;
      const emailLink = clone.querySelector('.card-email');
      emailLink.href = `mailto:${user.email}`;
      emailLink.textContent = `📧 ${user.email}`;
      // 3. Masukkan hasil cetakan ke dalam kontainer utama
      container.appendChild(clone);
    });
  } catch (error) {
    container.innerHTML = `<h4 class="text-danger text-center w-100 mt-5">⚠️ Gagal memuat data server!</h4>`;
  }
}
// Jalankan fungsi
dapatkanDataUser();