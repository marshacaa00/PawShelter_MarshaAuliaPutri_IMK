// --- PENGENDALI MODAL BOX UTAMA ---
const modalOverlay = document.getElementById('customModal');
const modalTitle = document.getElementById('modalTitle');
const modalContent = document.getElementById('modalContent');

function openModal(title, text) {
    if (modalTitle && modalContent && modalOverlay) {
        modalTitle.innerHTML = title;
        modalContent.innerHTML = text;
        modalOverlay.classList.add('active');
    }
}

function closeModal() {
    if (modalOverlay) {
        modalOverlay.classList.remove('active');
    }
}

window.onclick = function(event) {
    if (event.target == modalOverlay) {
        closeModal();
    }
}

// --- POP-UP LOKASI DENGAN GAMBAR MAPS & SHELTER ---
function bukaLokasiPopUp(event) {
    event.preventDefault(); 
    
    const judul = "<i class='fa-solid fa-map-location-dot' style='color:var(--primary-blue);'></i> Lokasi & Fisik PawHome";
    
    const isiKonten = `
        <div style='text-align:center;'>
            <div style='display: flex; gap: 10px; margin-bottom: 15px;'>
                <div style='flex: 1;'>
                    <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=300&auto=format&fit=crop" alt="Peta Lokasi" style="width:100%; height:110px; object-fit:cover; border-radius:8px; border:1px solid #E5E5E5;">
                    <small style="font-size:0.7rem; color:#777777; font-weight:500;">Peta Google Maps 📍</small>
                </div>
                <div style='flex: 1;'>
                    <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=300&auto=format&fit=crop" alt="Gedung Shelter" style="width:100%; height:110px; object-fit:cover; border-radius:8px; border:1px solid #E5E5E5;">
                    <small style="font-size:0.7rem; color:#777777; font-weight:500;">Bangunan Shelter 🏠</small>
                </div>
            </div>

            <p style='font-weight:600; color:#333333; margin-bottom:4px; font-size:0.95rem;'><i class="fa-solid fa-building-user" style="color:#4FA095;"></i> Gedung PawHome Shelter</p>
            <p style='font-size:0.85rem; color:#777777; line-height:1.5; padding: 0 5px;'>Jl. Kasih Sayang Hewan No. 123, Blok C, Medan, Sumatera Utara (Tepat di seberang Taman Kota Medis)</p>
            
            <hr style='border:0; border-top:1px solid #E5E5E5; margin:12px 0;'>
            <p style='font-size:0.8rem; color:#d95366; font-weight:600; background-color:#fff5f6; padding:6px; border-radius:6px; display:inline-block;'><i class="fa-solid fa-clock"></i> Jam Kunjungan: Setiap Hari (09.00 - 17.00 WIB)</p>
        </div>
    `;
    
    openModal(judul, isiKonten);
}

// --- LOGIKA PENCARIAN REAL-TIME ---
function aksiCari() {
    const inputElement = document.getElementById('inputCari');
    if (!inputElement) return; // Mencegah error jika dijalankan di halaman non-pencarian

    const nilaiInput = inputElement.value.trim().toLowerCase();
    const semuaKartu = document.querySelectorAll('.animal-card');

    semaKartu.forEach(kartu => {
        const namaHewan = kartu.querySelector('h3').innerText.toLowerCase();
        if (namaHewan.includes(nilaiInput)) {
            kartu.style.display = "block"; 
        } else {
            kartu.style.display = "none";  
        }
    });
}

// Menjalankan pencarian saat tekan enter jika input box ada
document.addEventListener('DOMContentLoaded', () => {
    const inputElement = document.getElementById('inputCari');
    if(inputElement) {
        inputElement.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                aksiCari();
            }
        });
    }
});