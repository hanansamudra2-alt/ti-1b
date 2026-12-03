
const students = [
  {
    name: "Gilang Arya Saputra",
    nim: "2603015002",
    photo: "Data_Kelas/profil-gilang-1b-informatika/1000418638.jpg",
    link: "Data_Kelas/profil-gilang-1b-informatika/index.html"
  },
  {
    name: "Farel Fadillah",
    nim: "2603015008"
  },
  {
    name: "Rafi Putra Riandy",
    nim: "2603015012",
    photo: "Data_Kelas/biodata-rafi/foto.jpg",
    link: "Data_Kelas/biodata-rafi/index.html"
  },
  {
    name: "Fiqih Danawangsa",
    nim: "2603015014",
    photo: "Data_Kelas/biodata_fiqih_danawangsa/assets/img/foto-profil.png",
    link: "Data_Kelas/biodata_fiqih_danawangsa/index.html"
  },
  {
    name: "Fahri Wijayana",
    nim: "2603015016",
    photo: "Data_Kelas/poster_buronan_project/12730.jpg",
    link: "Data_Kelas/poster_buronan_project/index.html"
  },
  {
    name: "Alif Farandhiya Naufal Abyan",
    nim: "2603015018",
    photo: "Data_Kelas/AlifFarandhione/image1alif.jpeg",
    link: "Data_Kelas/AlifFarandhione/AlifFarandh1one.html"
  },
  {
    name: "Muhammad Dzikran El Shirazy",
    nim: "2603015020"
  },
  {
    name: "Ibnu Haidar Jiyad",
    nim: "2603015026",
    photo: "Data_Kelas/Biodata_Ibnu/Ibnu.jpg",
    link: "Data_Kelas/Biodata_Ibnu/profil.html?id=7"
  },
  {
    name: "Muhammad Rafi Saputra",
    nim: "2603015030",
    photo: "Data_Kelas/biodata_rafi_saputra/assets/foto-profil.jpg",
    link: "Data_Kelas/biodata_rafi_saputra/index.html"
  },
  {
    name: "Sulthan Fathir Affandi",
    nim: "2603015036"
  },
  {
    name: "Ahnaf Habibi",
    nim: "2603015038",
    photo: "Data_Kelas/biodata-ahnaf/assets/foto.png",
    link: "Data_Kelas/biodata-ahnaf/index.html"
  },
  {
    name: "Muhammad Hadi",
    nim: "2603015040",
    photo: "Data_Kelas/biodata_Hadi/profil.jpeg",
    link: "Data_Kelas/biodata_Hadi/index.html"
  },
  {
    name: "Ragil Prasetyo",
    nim: "2603015042",
    photo: "images/Ragil.jpeg",
    link: "profil.html?id=8"
  },
  {
    name: "Yusuf Yudhistira",
    nim: "2603015044",
    photo: "images/Yudhis.JPG",
    link: "Data_Kelas/Biodata_Yudhis/Yudhis.html"
  },
  {
    name: "Nafisha Desty Arafah Pasaribu",
    nim: "2603015048"
  },
  {
    name: "Haikal Al Farizy",
    nim: "2603015052"
  },
  {
    name: "Duta Eka Maulana",
    nim: "2603015054"
  },
  {
    name: "Panca Restu Surahman",
    nim: "2603015056"
  },
  {
    name: "Ibrahim Gathan Ramadhan",
    nim: "2603015058",
    photo: "images/Gathan.jpeg",
    link: "profil.html?id=10"
  },
  {
    name: "Nadia Salsabilla Arsa Putri",
    nim: "2603015060"
  },
  {
    name: "Yofan Pratama Debi",
    nim: "2603015062",
    photo: "Data_Kelas/Website Biodata Yofan/YofanImage.jpeg",
    link: "Data_Kelas/Website Biodata Yofan/Yofan.html"
  },
  {
    name: "Radit Mulya Saputra",
    nim: "2603015066"
  },
  {
    name: "Muhammad Alfa Reza",
    nim: "2603015068",
    photo: "Data_Kelas/Biodata_/WhatsApp Image 2026-12-03 at 12.33.16.jpeg",
    link: "Data_Kelas/Biodata_/eja.html"
  },
  {
    name: "Kifarayyan Aryabisena",
    nim: "2603015070"
  },
  {
    name: "Mahatir Abdurrahman Saleh",
    nim: "2603015072",
    photo: "Data_Kelas/Biodata_Mahatir/Mahatir.jpeg",
    link: "Data_Kelas/Biodata_Mahatir/Mah.html"
  },
  {
    name: "Ahmad Waatsiq Addaulah",
    nim: "2603015074",
    photo: "Data_Kelas/Biodata_Watsiq/foto-profil.jpg",
    link: "Data_Kelas/Biodata_Watsiq/Watsiq.html"
  },
  {
    name: "Muhammad Enggal Zidni",
    nim: "2603015076"
  },
  {
    name: "Alifa Nabila Meyzahra",
    nim: "2603015078"
  },
  {
    name: "Fasha Anugrah Pratama",
    nim: "2603015080",
    photo: "Data_Kelas/biodata-fasha-final/foto-fasha.jpg",
    link: "Data_Kelas/biodata-fasha-final/Biodata-Fasha index.html"
  },
  {
    name: "Fardhan Firmansyah",
    nim: "2603015084",
    photo: "images/Fardhan.jpg",
    link: "profil.html?id=2"
  },
  {
    name: "Salwa Nurul Triyani",
    nim: "2603015086"
  },
  {
    name: "Muhammad Al-Aqso Panglia",
    nim: "2603015088",
    photo: "Data_Kelas/Biodata Aqso/foto.jpg",
    link: "Data_Kelas/Biodata Aqso/Biodata.html"
  },
  {
    name: "Syahril Ardiansyah",
    nim: "2603015090",
    photo: "Data_Kelas/biodata_syahril_1b/assets/foto.jpg",
    link: "Data_Kelas/biodata_syahril_1b/index.html"
  },
  {
    name: "Pahwilul Ustadi",
    nim: "2603015092",
    photo: "images/Ustadi.jpg",
    link: "profil.html?id=3"
  },
  {
    name: "Hanan Samudra Riyadi",
    nim: "2603015094"
  }
];

const studentGrid = document.getElementById("studentGrid");
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");
const totalStudents = document.getElementById("totalStudents");

// Membuat kartu mahasiswa
function displayStudents(data) {
  studentGrid.innerHTML = "";

  data.forEach((student) => {
    const initials = student.name
      .split(" ")
      .slice(0, 2)
      .map(word => word[0])
      .join("")
      .toUpperCase();

    const photo = student.photo || "";
    const link = student.link || "#students";
    const status = student.link
      ? "Lihat biodata"
      : "Biodata segera ditambahkan";

    const card = document.createElement("article");
    card.className = "student-card";

    card.innerHTML = `
      <a class="student-link" href="${link}">
        <div class="student-photo-wrap">
          <img
            class="student-photo"
            src="${photo}"
            alt="Foto ${student.name}"
            loading="lazy"
            onerror="this.style.display='none'; this.nextElementSibling.style.display='grid';"
          >

          <span class="photo-fallback">${initials}</span>
          <span class="card-arrow" aria-hidden="true">↗</span>
        </div>

        <div class="student-info">
          <span class="student-tag">INFORMATIKA STUDENT</span>
          <h3>${student.name}</h3>
          <p>${student.nim}</p>
          <span class="open-profile">
            ${status} <span aria-hidden="true">→</span>
          </span>
        </div>
      </a>
    `;

    studentGrid.appendChild(card);
  });

  emptyState.hidden = data.length !== 0;
}

// Menampilkan semua mahasiswa saat website dibuka
displayStudents(students);

// Menampilkan jumlah mahasiswa
totalStudents.textContent = students.length;

// Fitur pencarian nama dan NIM
searchInput.addEventListener("input", function () {
  const keyword = this.value.trim().toLowerCase();

  const filteredStudents = students.filter((student) => {
    return (
      student.name.toLowerCase().includes(keyword) ||
      student.nim.includes(keyword)
    );
  });

  displayStudents(filteredStudents);
});
