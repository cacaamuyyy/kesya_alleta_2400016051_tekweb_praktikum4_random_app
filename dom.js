// Daftar fakta acak
const facts = [
  "The first oranges weren’t orange—they were green.",
  "Octopuses have three hearts and blue blood.",
  "A group of flamingos is called a 'flamboyance'.",
  "Cows have best friends and get stressed when separated.",
  "Wombat poop is cube-shaped to prevent it from rolling away.",
  "Honey never spoils. Archaeologists have found edible honey in ancient Egyptian tombs.",
  "A shrimp's heart is in its head.",
  "There’s a species of jellyfish that can revert to its juvenile form after reaching adulthood — essentially making it biologically immortal.",
  "Bananas are berries, but strawberries aren’t.",
  "The shortest war in history lasted only 38 minutes — between Britain and Zanzibar in 1896."
];

// Ambil elemen dari DOM
const factText = document.getElementById('fact-text');
const nextFactBtn = document.getElementById('next-fact-btn');

// Fungsi untuk ambil fakta acak
function getRandomFact() {
  const randomIndex = Math.floor(Math.random() * facts.length);
  return facts[randomIndex];
}

// Tambahkan event saat tombol diklik
nextFactBtn.addEventListener('click', () => {
  factText.textContent = getRandomFact();
});