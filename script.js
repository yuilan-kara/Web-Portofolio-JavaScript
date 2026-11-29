const tombolTema = document.querySelector("#btn-tema");

tombolTema.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    tombolTema.textContent = "Light Mode";
  } else {
    tombolTema.textContent = "Dark Mode";
  }
});

const form = document.querySelector("#form-kontak");
const konfirmasi = document.querySelector("#konfirmasi");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const nama = document.querySelector("#nama").value;

  konfirmasi.textContent = "Halo " + nama + ", pesan Anda berhasil terkirim!";
});
