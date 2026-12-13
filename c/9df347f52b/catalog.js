// Первые ароматы из прайса магазина. Цена каждой позиции указана за 5 мл.
const products = [
  ["hfc-musk-flower", "HFC", "Musk Flower", 2300],
  ["hfc-devils-intrigue", "HFC", "Devil’s Intrigue", 2250],
  ["hfc-chic-blossom", "HFC", "Chic Blossom", 1500],
  ["hfc-pink-moon", "HFC", "Pink Moon", 2000, "gray"],
  ["hfc-wear-love", "HFC", "Wear Love Everywhere", 1400, "gray"],
  ["hfc-sweet-spoiled", "HFC", "Sweet & Spoiled", 1300],
  ["hfc-dazzling-girls", "HFC", "Dazzling Girls", 2000, "gray"],
  ["hfc-i-wanna-be-loved-by-you", "HFC", "I Wanna Be Loved by You", 1600, "gray"],
  ["hfc-wrap-in-dreams", "HFC", "Wrap Me in Dreams", 1500, "gray"],
  ["hfc-or-noir", "HFC", "Or Noir", 1500, "gray"],
  ["dries-van-noten-soie-malaquais", "Dries Van Noten", "Soie Malaquais", 4500],
  ["dries-van-noten-fleur-du-mal", "Dries Van Noten", "Fleur du Mal", 4500, "warm"],
  ["dries-van-noten-velvet-violet", "Dries Van Noten", "Velvet Violet", 4500],
  ["dries-van-noten-vanille-camouflage", "Dries Van Noten", "Vanille Camouflage", 5000, "warm"],
  ["dries-van-noten-havana-gold", "Dries Van Noten", "Havana Gold", 3500],
  ["dries-van-noten-rosa-carnivora", "Dries Van Noten", "Rosa Carnivora", 3000],
  ["boadicea-the-victorious-heroine", "Boadicea the Victorious", "Heroine", 3500],
  ["boadicea-the-victorious-bodacious", "Boadicea the Victorious", "Bodacious", 2000]
].map(([id, brand, name, price, photoTone = '']) => ({
  id, brand, name, price, photoTone, category: 'Парфюмерия', unit: '5 мл', image: 'products/' + id + '.webp?v=10',
}));
