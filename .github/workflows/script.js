// ===============================
// UTIL
// ===============================
function randomReply(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// ===============================
// DATA BALASAN BERDASARKAN TYPE
// ===============================
const typeReplies = {
  marah: [
    `Aku paham kenapa ini bikin kamu kesel.
Kalau chat belum dibalas, wajar kalau kepikiran.

Saran aku, coba tarik napas dulu.
Balas dengan tenang biar masalahnya nggak makin panjang.`,

    `Situasi kayak gini memang nyebelin.
Tapi emosi jarang bikin keadaan membaik.

Lebih baik sampaikan dengan kata yang sopan dan jelas.`,

    `Aku ngerti perasaan kamu.
Tenang dulu ya, jangan langsung bereaksi.
Respon yang baik biasanya dapat hasil yang lebih baik juga.`
  ],

  negosiasi: [
    `Untuk harga, aku sudah sesuaikan dengan kondisi barang.
Masih bisa nego sedikit, semoga kita bisa sama-sama cocok.`,

    `Harganya sudah aku buat seadil mungkin.
Kalau ada penawaran, silakan disampaikan dengan sopan ya.`,

    `Aku terbuka untuk diskusi harga.
Semoga kita bisa ketemu di harga yang pas.`
  ],

  customer: [
    `Terima kasih sudah menghubungi.
Aku bantu jelaskan dengan singkat dan jelas ya.`,

    `Halo, terima kasih atas pesannya.
Aku akan bantu sesuai yang kamu butuhkan.`,

    `Pesan kamu sudah aku terima.
Yuk, kita bahas satu per satu.`
  ],

  default: [
    `Pesan kamu sudah aku baca.
Jawab dengan tenang, jelas, dan fokus ke solusi.`,

    `Sampaikan dengan bahasa yang sopan dan jelas,
biar lawan bicara juga enak merespon.`,

    `Balasan yang baik biasanya sederhana tapi tepat sasaran.`
  ]
};

// ===============================
// DATA INTENT BOT (OBROLAN)
// ===============================
const intents = [
  {
    keywords: ["halo", "hai", "hello"],
    replies: [
      "Hai 👋 ada yang bisa aku bantu?",
      "Halo! Aku siap bantu kamu 😊",
      "Hai! Mau ngobrol atau tanya sesuatu?"
    ]
  },
  {
    keywords: ["belajar", "coding", "ngoding"],
    replies: [
      "Mau belajar coding apa? HTML, CSS, atau JavaScript?",
      "Coding itu seru! Kamu masih pemula atau sudah pernah coba?",
      "Siap! Aku bantu pelan-pelan sampai paham."
    ]
  },
  {
    keywords: ["capek", "sedih", "lelah"],
    replies: [
      "Aku ngerti 😔 mau cerita?",
      "Istirahat sebentar juga nggak apa-apa.",
      "Pelan-pelan ya, kamu nggak sendirian."
    ]
  }
];

// ===============================
// LOGIKA BOT CHAT
// ===============================
function getBotReply(message) {
  message = message.toLowerCase();

  for (let intent of intents) {
    for (let keyword of intent.keywords) {
      if (message.includes(keyword)) {
        return randomReply(intent.replies);
      }
    }
  }

  return "Aku sudah baca pesannya. Mau dijelaskan lebih detail?";
}

// ===============================
// GENERATE BALASAN UTAMA
// ===============================
function generate() {
  const type = document.getElementById("type").value;
  const input = document.getElementById("input").value.trim();
  const output = document.getElementById("output");

  if (!input) {
    output.value = "Tolong isi pesannya dulu ya 🙂";
    return;
  }

  let reply = "";

  // PRIORITAS 1: TYPE (marah, negosiasi, customer)
  if (typeReplies[type]) {
    reply = randomReply(typeReplies[type]);
  } else {
    reply = randomReply(typeReplies.default);
  }

  // PRIORITAS 2: TAMBAHAN RESPON BOT (kalau input berupa chat)
  if (input.length > 3) {
    reply += "\n\n" + getBotReply(input);
  }

  output.value = reply;
  output.style.height = "auto";
  output.style.height = output.scrollHeight + "px";
}

// ===============================
// COPY
// ===============================
function copy() {
  const output = document.getElementById("output");
  if (!output.value) return;
  output.select();
  document.execCommand("copy");
  alert("Disalin ✅");
}