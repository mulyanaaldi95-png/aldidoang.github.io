// INTERAKSI DARK/LIGHT MODE TOGGLE
const themeToggle = document.querySelector('.theme-toggle');
const themeIcon = document.getElementById('theme-icon');

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    
    if (document.body.classList.contains('light-theme')) {
        themeIcon.classList.replace('fa-moon', 'fa-sun');
    } else {
        themeIcon.classList.replace('fa-sun', 'fa-moon');
    }
});

// ANIMASI PENGISIAN SKILL BAR SAAT SCROLL SAMPAI DI SEKSI KEMAMPUAN
const skillsSection = document.getElementById('skills');
const progressBars = document.querySelectorAll('.bar span');

function showProgress() {
    progressBars.forEach(progressBar => {
        // Mengambil kelas dari masing-masing progress bar untuk menentukan lebar
        if(progressBar.classList.contains('software')) {
            progressBar.style.width = '75%';
        } else if(progressBar.classList.contains('teamwork')) {
            progressBar.style.width = '90%';
        } else if(progressBar.classList.contains('hardware')) {
            progressBar.style.width = '80%';
        }
    });
}

function hideProgress() {
    progressBars.forEach(p => { p.style.width = '0'; });
}

// Deteksi posisi scroll
window.addEventListener('scroll', () => {
    const sectionPos = skillsSection.getBoundingClientRect().top;
    const screenPos = window.innerHeight / 1.2;

    if(sectionPos < screenPos) {
        showProgress();
    } else {
        hideProgress(); // reset animasinya saat scroll menjauh kembali ke atas
    }
});

// AKTIFKAN LINK MENU PADA NAVBAR SESUAI POSISI SCROLL SEKSI AKTIF
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('nav ul li a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('nav ul li a[href*=' + id + ']').classList.add('active');
            });
        }
    });
};