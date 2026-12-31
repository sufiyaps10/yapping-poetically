// src/poems.js
// Poem metadata: id must be unique; file path must match public/poems/... exactly
export const english = [
  { id: "Lost", title: "Lost", file: "/poems/english/Lost.txt", theme: "sad",latest:true},
  { id: "a-way", title: "A Way", file: "/poems/english/A Way.txt" },
  { id: "affection", title: "Affection", file: "/poems/english/Affection.txt", theme: "romantic" },
  { id: "her", title: "Her", file: "/poems/english/Her.txt", theme: "romantic" }, // renamed from Affection pt2
  { id: "as-i-breathe", title: "As I Breathe", file: "/poems/english/As i breathe.txt", theme: "romantic" },
  { id: "eleventh-hour", title: "Eleventh Hour", file: "/poems/english/Eleventh Hour.txt", theme: "sad" },
  { id: "heart-full", title: "Heart Full Of Poems", file: "/poems/english/Heart Full Of Poems.txt", theme: "romantic" },
  { id: "if-i-were", title: "If I Were To Write One Last Poem On You", file: "/poems/english/If I Were To Write One Last Poem On You.txt", theme: "chill" },
  { id: "rant-fest", title: "Rant Fest", file: "/poems/english/Rant Fest.txt", theme: "chill" },
  { id: "coward-poet", title: "Coward poet", file: "/poems/english/Coward poet.txt" },
  // add more english poems here
];

export const urdu = [
  { id: "kaash-ya-khair", title: "Kaash ya Khair", file: "/poems/urdu/Kaash ya Khair.txt", theme: "chill",latest:true},
  { id: "tu-na-aana", title: "Tu Na Aana", file: "/poems/urdu/Tu Na Aana.txt", theme: "sad",latest:true},
  { id: "tu-aajana", title: "Tu Aajana", file: "/poems/urdu/Tu Aajana.txt", theme: "romantic",latest:true},
  { id: "11th-february", title: "11th February", file: "/poems/urdu/11th February.txt", theme: "chill"},
  { id: "aakhir-kyun", title: "Aakhir Kyun", file: "/poems/urdu/Aakhir Kyun.txt", theme: "sad" },
  { id: "chaand-si", title: "Chaand si haseen", file: "/poems/urdu/Chaand si haseen.txt", theme: "romantic" },
  { id: "intezaar", title: "Intezaar", file: "/poems/urdu/Intezaar.txt", theme: "chill" },
  { id: "kya-tum", title: "Kya tum sunogi", file: "/poems/urdu/Kya tum sunogi.txt", theme: "romantic" },
  { id: "kyu-nahi", title: "Kyu nahi", file: "/poems/urdu/Kyu nahi.txt", theme: "sad" },
  { id: "manzar", title: "Manzar", file: "/poems/urdu/Manzar.txt", theme: "romantic" },
  { id: "mukhtalif", title: "Mukhtalif", file: "/poems/urdu/Mukhtalif.txt", theme: "sad" },
  { id: "untitled", title: "Untitled", file: "/poems/urdu/Untitled.txt", theme: "chill" },
  { id: "yaad", title: "Yaad", file: "/poems/urdu/Yaad.txt", theme: "chill" },
  // add more urdu poems here
];

// Add your 2026 poems here. Keep each poem in public/poems/2026/
export const year2026 = [
  { id: "2026-aakhir-kyun", title: "Aakhir Kyun?", file: "/poems/2026/Aakhir Kyun.txt", theme: "sad" },
  { id: "2026-been-a-while", title: "Been a while", file: "/poems/2026/Been a while.txt", theme: "chill" },
  { id: "2026-chamber-of-refections", title: "Chamber of refections", file: "/poems/2026/Chamber of refections.txt", theme: "sad" },
  { id: "2026-ghost-of-her", title: "Ghost of her", file: "/poems/2026/Ghost of her.txt", theme: "sad" },
  { id: "2026-kya-likhun", title: "Kya Likhun?", file: "/poems/2026/Kya Likhun.txt", theme: "romantic" },
  { id: "2026-look-for-you", title: "Look for you", file: "/poems/2026/Look for you.txt", theme: "sad" },
  { id: "2026-tujhko-hi-likhun", title: "Tujhko Hi Likhun", file: "/poems/2026/Tujhko Hi Likhun.txt", theme: "romantic" },
  { id: "2026-untitled-1", title: "Untitled 1", file: "/poems/2026/Untitled 1.txt", theme: "chill" },
  { id: "2026-untitled-2", title: "Untitled 2", file: "/poems/2026/Untitled 2.txt", theme: "sad" },
  { id: "2026-untitled-3", title: "Untitled 3", file: "/poems/2026/Untitled 3.txt", theme: "romantic" },
  { id: "2026-what-if-i-die", title: "What if i die", file: "/poems/2026/What if i die.txt", theme: "chill" },
  { id: "2026-whispering", title: "Whispering", file: "/poems/2026/Whispering.txt", theme: "romantic" },
];

export default { english, urdu, "2026": year2026 };
