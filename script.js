document.addEventListener("DOMContentLoaded", () => {

        /* ========================
       SAYFA GEÇİŞLERİ
    ======================== */
    const menuButtons = document.querySelectorAll(".menu button");

    function showPage(id) {
        // sayfalar
        document.querySelectorAll(".page").forEach(p => p.classList.add("hidden"));
        document.getElementById(id).classList.remove("hidden");

        // menü aktif durumu
        menuButtons.forEach(btn => btn.classList.remove("active"));
        const clicked = Array.from(menuButtons).find(b => b.getAttribute("onclick")?.includes(id));
        if (clicked) clicked.classList.add("active");
    }

    window.showPage = showPage;
    // ilk açılışta Ağrı Ölçer’i aktif yap
    showPage('agri');
    /* ========================
       FLACC SKOR HESAPLAMA
    ======================== */

    let flaccValues = {};

    const flaccButtons = document.querySelectorAll(".flacc-buttons button");

    flaccButtons.forEach(btn => {
        btn.addEventListener("click", () => {

            const parent = btn.parentElement;

            parent.querySelectorAll("button").forEach(b => b.classList.remove("selected"));

            btn.classList.add("selected");

            const category = parent.previousElementSibling.innerText;
            flaccValues[category] = Number(btn.dataset.value);

            updateFlaccTotal();
        });
    });

    function updateFlaccTotal() {
        let total = Object.values(flaccValues).reduce((a, b) => a + b, 0);
        document.getElementById("flaccTotal").innerText = total;
    }

    document.getElementById("resetFlacc").addEventListener("click", () => {
        flaccValues = {};
        flaccButtons.forEach(btn => btn.classList.remove("selected"));
        document.getElementById("flaccTotal").innerText = 0;
    });



    /* ========================
       HEMŞİRE – DOZAJ HESAPLAMA
    ======================== */

    window.calculateDose = function () {
        const weight = Number(document.getElementById("kgInput").value);
        const age = Number(document.getElementById("ageInput").value);

        const resultBox = document.getElementById("nurseResult");

        if (!weight || weight <= 0) {
            resultBox.classList.remove("hidden");
            resultBox.innerHTML = "<b>Hata:</b> Lütfen geçerli kilo girin.";
            return;
        }

        const paracetamolMg = weight * 15;
        const paracetamolMl = (paracetamolMg * 5) / 120;

        let ibuprofenInfo = "6 aydan küçüklerde önerilmez.";

        if (age >= 6) {
            const ibuMg = weight * 10;
            const ibuMl = (ibuMg * 5) / 100;
            ibuprofenInfo = `${ibuMl.toFixed(1)} ml (${ibuMg.toFixed(1)} mg)`;
        }

        resultBox.classList.remove("hidden");

        resultBox.innerHTML = `
            <b>Parasetamol:</b> ${paracetamolMl.toFixed(1)} ml (${paracetamolMg.toFixed(1)} mg)<br><br>
            <b>İbuprofen:</b> ${ibuprofenInfo}
        `;
    };


    /* ========================
       AI KAMERA MODÜLÜ
    ======================== */

    const video = document.getElementById("video");
    const startBtn = document.getElementById("startBtn");
    const stopBtn = document.getElementById("stopBtn");
    const scanBtn = document.getElementById("scanBtn");

    const noCamera = document.getElementById("no-camera");
    const cameraError = document.getElementById("camera-error");
    const resultBox = document.getElementById("resultBox");
    const resultScore = document.getElementById("resultScore");

    let stream = null;

    startBtn.onclick = async () => {
        try {
            stream = await navigator.mediaDevices.getUserMedia({ video: true });
            video.srcObject = stream;

            noCamera.classList.add("hidden");
            cameraError.classList.add("hidden");

            startBtn.classList.add("hidden");
            stopBtn.classList.remove("hidden");
            scanBtn.classList.remove("hidden");

        } catch {
            cameraError.classList.remove("hidden");
        }
    };

    stopBtn.onclick = () => {
        if (stream) stream.getTracks().forEach(t => t.stop());

        startBtn.classList.remove("hidden");
        stopBtn.classList.add("hidden");
        scanBtn.classList.add("hidden");
        noCamera.classList.remove("hidden");
    };

    scanBtn.onclick = () => {
        const score = Math.floor(Math.random() * 8);
        resultScore.textContent = `${score} / 7`;
        resultBox.classList.remove("hidden");
    };


        /* ========================
       EĞİTİM – AKORDEON
    ======================== */
    const eduCards = document.querySelectorAll(".edu-card");

    eduCards.forEach(card => {
        const header = card.querySelector(".edu-header");
        const body = card.querySelector(".edu-body");

        header.addEventListener("click", () => {
            // açık/kapalı durumunu değiştir
            card.classList.toggle("open");
        });
    });



});
