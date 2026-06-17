const bgMusic = document.getElementById('bgMusic');
const radioStatic = document.getElementById('radioStatic');
const muteIcon = document.getElementById('muteIcon');
const muteBtn = document.getElementById('muteBtn');
const voicePlayer = document.getElementById('voicePlayer');
const waveContainer = document.getElementById('waveContainer');

function startWebsite() {
    document.getElementById('welcomeScreen').style.top = '-100%';
    document.getElementById('mainContent').classList.remove('hidden');
    muteBtn.style.display = 'flex';

    bgMusic.play().catch(err => console.log("Autoplay blocked"));
    
    setInterval(updateAgeCounter, 1000);
    updateAgeCounter();
    
    // تشغيل المطر المتنوع التلقائي والممتع
    setInterval(createMagicRain, 400); 
}

function toggleMute() {
    if (bgMusic.muted) { bgMusic.muted = false; muteIcon.className = 'fas fa-volume-up'; }
    else { bgMusic.muted = true; muteIcon.className = 'fas fa-volume-mute'; }
}

// 🌧️ دالة المطر السحرية المتنوعة
function createMagicRain() {
    const container = document.getElementById('magicRain');
    if (!container) return;

    const el = document.createElement('div');
    el.classList.add('rain-element');

    const types = ['photo', 'heart', 'rose', 'leaf', 'snow'];
    const randomType = types[Math.floor(Math.random() * types.length)];

    if (randomType === 'photo') {
        const img = document.createElement('img');
        const randomImgNumber = Math.floor(Math.random() * 6) + 1;
        img.src = `images/star${randomImgNumber}.jpg`;
        img.classList.add('rain-photo');
        el.appendChild(img);
    } else {
        el.classList.add('rain-emoji');
        if (randomType === 'heart') el.innerText = '❤️';
        else if (randomType === 'rose') el.innerText = '🌹';
        else if (randomType === 'leaf') el.innerText = '🌸';
        else if (randomType === 'snow') el.innerText = '❄️';
    }

    const leftPosition = Math.random() * 100;
    const duration = Math.random() * 4 + 4;
    const scale = Math.random() * 0.4 + 0.7;

    el.style.left = `${leftPosition}vw`;
    el.style.animationDuration = `${duration}s`;
    el.style.transform = `scale(${scale})`;

    container.appendChild(el);
    setTimeout(() => { el.remove(); }, duration * 1000);
}

function updateAgeCounter() {
    const birthDate = new Date(2005, 5, 18, 0, 0, 0); 
    const now = new Date();
    let diffInMs = now - birthDate;
    const msInSecond = 1000, msInMinute = 60000, msInHour = 3600000, msInDay = 86400000, msInWeek = 604800000, msInYear = 31557600000;
    const msInMonth = msInYear / 12;

    const years = Math.floor(diffInMs / msInYear); diffInMs %= msInYear;
    const months = Math.floor(diffInMs / msInMonth); diffInMs %= msInMonth;
    const weeks = Math.floor(diffInMs / msInWeek); diffInMs %= msInWeek;
    const days = Math.floor(diffInMs / msInDay); diffInMs %= msInDay;
    const hours = Math.floor(diffInMs / msInHour); diffInMs %= msInHour;
    const minutes = Math.floor(diffInMs / msInMinute); diffInMs %= msInMinute;
    const seconds = Math.floor(diffInMs / msInSecond);

    document.getElementById('years').innerText = String(years).padStart(2, '0');
    document.getElementById('months').innerText = String(months).padStart(2, '0');
    document.getElementById('weeks').innerText = String(weeks).padStart(2, '0');
    document.getElementById('days').innerText = String(days).padStart(2, '0');
    document.getElementById('hours').innerText = String(hours).padStart(2, '0');
    document.getElementById('minutes').innerText = String(minutes).padStart(2, '0');
    document.getElementById('seconds').innerText = String(seconds).padStart(2, '0');
}

function blowCandle() {
    document.getElementById('flame').style.display = 'none';
    alert("أتمني تكون سنة سعيدة عليكي وتحققي كل اللي بتتمنيه يا رب! ❤️");
}

const loveMessages = [
    "Bَعِيداً عَنْ هَذَا كُلِّهِ، أَنَا أَوَّلَ مَرَّةٍ أَشُوفَ وَاحِدَةً عِنْدَهَا ٢١ سَنَةً بِالْحَلَاوَةِ وَالْجَمَالِ دَهِ! 💖",
    "مِش جَايَّةً مَعَايَا أَقُولِكِ أَجْمَلُ وَأَحْلَى مَنْ يُتِمُّ الْـ ٢١ وَاللهِ.. أَنْتِ بِحَلَاوَتِكِ وَمَلَامِحِكِ دِي آخِرِكِ تِتِمِّي الْـ ١٥ وَاللهِ! 😂♥️",
    "كُلُّ سَنَةٍ وَأَنْتِ طَيِّبَةٌ يَا أَحْلَى وَأَجْمَلَ وَاحِدَةً فِي حَيَاتِي.. حَضَرْتُ مَعَاكِ عِيدَ مِيلَادِكِ فِي ٢٠٢٣، ٢٠٢٤، وَ٢٠٢٥، وَوَصَلْنَا لِـ ٢٠٢٦.. أَرْبَعُ سِنِينَ مِش هَكُونُ بَأَفْوِرْ لَوْ قُلْتُ عَلَيْهِمِ الْأَجْمَلَ وَالْأَحْلَى فِي حَيَاتِي كُلِّهَا! 🥺✨",
    "حَابِبْ أَشْكُرَ أَبُوكِ وَأُمِّكِ عَلَى إِنْتَاجِ هَذَا الْمُنْتَجِ الْفَشِيخِ جِدّاً وَإِصْدَارِهِ يَوْمَ ١٨، وَمِنْ غَيْرِ تَارِيخِ انْتِهَاءِ.. كُلِّ مَا بْتِكْبَرْ بَتِحْلَوِّ وَتِبْقَى مُزَّةً أَكْتَرِ! 🔥😉",
    "عَايِزْ أَقُولَ إِنِّي بَعْشَقِكِ وَبَعْشَقَ الْيَوْمَ الَّذِي اتْوَلَدْتِ فِيهِ.. وَعَايِزْ أَقُولَ إِنَّ الْيَوْمَ دَهِ كَانَ أَحْلَى يَوْمَ فِي حَيَاتِي بَسْ مَكُنْتِشِ لِسَّهْ اتْوَلَدْتُ! فَقَادِرْ أَقُولَ إِنَّ الْيَوْمَ دَهِ أَحْسَنُ يَوْمَ بِالنِّسْبَةِ لِي حَتَّى مِنْ قَبْلِ مَا أَبْقَى مَوْجُودَ فِي الْحَيَاةِ دِي.. بَحِبِّبِّبِّبِّكِكِكِ! 🏹❤️",
    "رَبَّنَا يُخَلِّيكِ لِيَا يَا أَحْلَى وَأَجْمَلَ إِنْسَانَةٍ عَلَى الْكَوْكَبِ، وَتِفْضَلِي السِّنِينَ الْجَايَّةَ كُلَّهَا بِنَفْسِ الرُّروحِ الْحُلْوَةِ وَبِنَفْسِ سَلَكاَنِكِ.. وَهَتِفْضَلِي عَلَطُولِ أَنْقَى إِنْسَانَ أَنَا شُوفْتُهُ فِي حَيَاتِي.. 🌍💞"
];

function openMessage(index) {
    document.getElementById('popupMessageText').innerText = loveMessages[index];
    document.getElementById('messagePopup').classList.remove('hidden-popup');
}
function closePopup() { document.getElementById('messagePopup').classList.add('hidden-popup'); }

function checkDatePassword() {
    const d = document.getElementById('inputDay').value;
    const m = document.getElementById('inputMonth').value;
    const y = document.getElementById('inputYear').value;
    const errorMsg = document.getElementById('lock1Error');

    if(parseInt(d) === 18 && parseInt(m) === 6 && parseInt(y) === 2005) {
        errorMsg.style.color = "#4ade80"; errorMsg.innerText = "أشطر كتكوتة! ويلا بينا على الراديو السحري ✨";
        setTimeout(() => {
            document.getElementById('lockSection1').style.display = 'none';
            document.getElementById('audioSection').classList.remove('hidden-section');
            document.getElementById('lockSection2').classList.remove('hidden-section');
            document.getElementById('sidePetSection').classList.remove('hidden-section');
        }, 1500);
    } else { errorMsg.style.color = "#f43f5e"; errorMsg.innerText = "ركزيييي ❌"; }
}

function tuneRadio(stationNum) {
    voicePlayer.pause();
    waveContainer.classList.add('hidden-wave');
    document.getElementById('currentStationTxt').innerText = "جاري البحث عن موجة... ⚡";
    radioStatic.play();
    if (bgMusic && !bgMusic.muted) bgMusic.volume = 0.1;

    setTimeout(() => {
        radioStatic.pause(); radioStatic.currentTime = 0;
        document.getElementById('currentStationTxt').innerText = `بث مباشر: الرسالة الصوتية رقم ${stationNum} 🎙️`;
        voicePlayer.src = `audio/rec${stationNum}.mp3`;
        voicePlayer.play().catch(e => console.log("Audio file missing"));
        waveContainer.classList.remove('hidden-wave');
    }, 1000);

    voicePlayer.onended = () => {
        waveContainer.classList.add('hidden-wave');
        if (bgMusic && !bgMusic.muted) bgMusic.volume = 1.0;
        document.getElementById('currentStationTxt').innerText = "المحطة الحالية: في وضع الانتظار 📻";
    };
}

function checkNamePassword() {
    const name = document.getElementById('inputName').value.trim();
    const errorMsg = document.getElementById('lock2Error');
    if(name === "انا" || name === "نور" || name === "أنا") {
        errorMsg.style.color = "#4ade80"; errorMsg.innerText = "صح يا قمر! اتفتحت خريطة النجوم 😍";
        setTimeout(() => {
            document.getElementById('lockSection2').style.display = 'none';
            document.getElementById('starMapSection').classList.remove('hidden-section');
        }, 1500);
    } else { errorMsg.style.color = "#f43f5e"; errorMsg.innerText = "ركزيييي ❌"; }
}

function sealTimeCapsule() {
    const text = document.getElementById('capsuleInput').value.trim();
    if(!text) { alert("اكتبي حاجة الأول يا كسلانة! 😂"); return; }
    localStorage.setItem('birthdayCapsule2027', text);
    document.getElementById('capsuleForm').classList.add('hidden-anim');
    document.getElementById('capsuleLockedMsg').classList.remove('hidden-anim');
}

const starMemories = {
    1: { title: "مَعَانَا أَوَّل نَجْمَة 🌟", text: "معانا اول نجمة صغيرة كانت لسه مكملتش سنة بس جمالها مكمل سنين... 💖", img: "images/star1.jpg" },
    2: { title: "النَّجْمَة بَدَأَت تَكْبَر 🌸", text: "النجمه بدات تكبر شويه وبقا عندها 7 سنين وحلوت وبقت مزه اكتر واكتر... 🥰", img: "images/star2.jpg" },
    3: { title: "النَّجْمَة كِبْرِت خَالِص ✨", text: "النجمة كبرتتت خالص وبقا عندها 19 سنه وملامحها بقت احلي ملامح... 🥺❤️", img: "images/star3.jpg" },
    4: { title: "النَّجْمَة بَقَت عِشْرِين 💎", text: "النجمة خلاص بقت عشرين سنة خلاص وبقا عندها اجمل عيون ف الكوووووكب كله... 👀", img: "images/star4.jpg" },
    5: { title: "النَّجْمَة دِي حَرَقَت دَمِّي 💥🔥", text: "النجمه دي حرقت دميي وقتهااا بس بعيد عن حرقة الدم اي الحلاوة دي ؟?!", img: "images/star5.jpg" },
    6: { title: "النَّجْمَة الْمُكْتَمِلَة 🌌🚀", text: "هنا بقا اقدر اقول نجمه بجد ونجمه مكتمله من حيث كل حاجه حرفيا... 🚀😉", img: "images/star6.jpg" }
};

function openStarMemory(id) {
    const mem = starMemories[id];
    document.getElementById('starMemoryTitle').innerText = mem.title;
    document.getElementById('starMemoryText').innerText = mem.text;
    document.getElementById('starMemoryImg').src = mem.img;
    document.getElementById('starModal').classList.remove('hidden-modal');
}
function closeStarModal() { document.getElementById('starModal').classList.add('hidden-modal'); }

// ==================== 🎮 كود لعبة الـ XO السحرية المعدل ليبقى ظاهراً ====================
let board = ["", "", "", "", "", "", "", "", ""];
let isGameActive = true;

function playerMove(cell) {
    const index = cell.getAttribute('data-index');
    if (board[index] !== "" || !isGameActive) return;

    board[index] = "X"; cell.innerText = "X"; cell.classList.add('x-glow');

    if (checkXOWin("X")) {
        // اللعبة تظل ظاهرة بالكامل وتغير النص فقط بدون أي إخفاء
        endXOGame("حتى الكمبيوتر عارف إنك دايماً بتكسبي قلبي.. مفيش فايدة، إنتي دايماً كسبانة! 🏆✨"); return;
    }
    if (!board.includes("")) { endXOGame("تعادل؟ لأ مفيش تعادل معاكي، إنتي الفائزة بالحب دايماً! ❤️"); return; }

    isGameActive = false;
    document.getElementById('xoStatus').innerText = "ممدوح بيفكر... 🤔";
    setTimeout(() => { aiMove(); }, 600);
}

function aiMove() {
    let emptyCells = [];
    board.forEach((val, idx) => { if (val === "") emptyCells.push(idx); });

    if (emptyCells.length > 0) {
        const randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
        board[randomIndex] = "O";
        const cell = document.querySelector(`.xo-cell[data-index='${randomIndex}']`);
        cell.innerText = "O"; cell.classList.add('o-glow');

        if (checkXOWin("O")) {
            endXOGame("أنا كسبت الكمبيوتر؟ تؤ، ده كود ممدوح هو اللي غفلني عشان يقولك إني مغلوب في حبك! 🫣❤️"); return;
        }
        if (!board.includes("")) { endXOGame("تعادل؟ لأ مفيش تعادل معاكي، إنتي الفائزة بالحب دايماً! ❤️"); return; }

        isGameActive = true;
        document.getElementById('xoStatus').innerText = "دورك يا قمر العبي خانة تانية! ⚔️";
    }
}

function checkXOWin(player) {
    const winPatterns = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    return winPatterns.some(p => p.every(i => board[i] === player));
}
function endXOGame(msg) { 
    isGameActive = false; 
    document.getElementById('xoStatus').innerText = msg; 
    document.getElementById('xoStatus').style.color = "#fcd34d"; 
    // تأكيد بقاء السيكشن مرئياً بوضوح كامل
    document.querySelector('.xo-section').style.opacity = "1";
    document.querySelector('.xo-section').style.display = "block";
}
function resetXO() {
    board = ["", "", "", "", "", "", "", "", ""]; isGameActive = true;
    document.getElementById('xoStatus').innerText = "دليلك: إنتي الـ (X) وممدوح الـ (O) .. ابدأي اللعب!";
    document.getElementById('xoStatus').style.color = "#e2e8f0";
    document.querySelectorAll('.xo-cell').forEach(c => { c.innerText = ""; c.classList.remove('x-glow', 'o-glow'); });
}

// ==================== 🚫 كود الزرار الممنوع ====================
function triggerForbiddenButton() { document.getElementById('loveContractModal').classList.remove('hidden-contract'); }
function closeContract() { document.getElementById('loveContractModal').classList.add('hidden-contract'); }