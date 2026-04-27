const knowledgeBase = {
    "asal usul": "Silat Cekak berasal dari Kedah dan diamalkan oleh panglima kanan kerajaan Kedah pada zaman Sultan Ahmad Tajuddin II[cite: 1, 125].",
    "maksud cekak": "Cekak bermaksud bertanggungjawab (makan cekak), bergaduh (bercakak), dan segenggam/intisari (secekak) [cite: 94-115].",
    "matapelajaran": "Silat Cekak mempunyai 21 buah matapelajaran yang menekankan 99% pertahanan dan 1% serangan[cite: 2, 54].",
    "senjata": "Senjata rasmi Silat Cekak ialah Parang Lading yang digunakan khas untuk mempertahankan diri[cite: 58].",
    "guru utama": "Guru Utama sekarang ialah YM Datuk Haji Maideen Bin Kadir Shah yang menerajui sejak 2009[cite: 12, 139].",
    "kaedah": "Kaedah Silat Cekak diilhamkan dari pergerakan solat iaitu Doa (A), Qiam (B), Rukuk (C), dan Takbir (D)[cite: 4].",
    "pantun": "Lahirnya Cekak kerana kesedaran, bukan bermusuh sebagai tujuan, untuk mendaulatkan seni kebangsaan[cite: 29].",
    "slogan": "Slogan Silat Cekak adalah 99% mempertahankan diri dan 1% menyerang[cite: 2, 7]."
};

function sendMessage() {
    const inputField = document.getElementById("user-input");
    const chatBox = document.getElementById("chat-box");
    let userText = inputField.value.toLowerCase();

    if (userText.trim() === "") return;

    // Papar mesej user
    chatBox.innerHTML += `<div class="user-msg">${inputField.value}</div>`;
    inputField.value = "";

    // Logik Jawapan
    let botResponse = "Maaf, saya tidak mempunyai maklumat tentang itu. Sila tanya tentang sejarah, matapelajaran atau maksud Cekak.";
    
    for (let key in knowledgeBase) {
        if (userText.includes(key)) {
            botResponse = knowledgeBase[key];
            break;
        }
    }

    // Papar mesej bot selepas sedikit lengah (delay)
    setTimeout(() => {
        chatBox.innerHTML += `<div class="bot-msg">${botResponse}</div>`;
        chatBox.scrollTop = chatBox.scrollHeight;
    }, 500);
}