// data.js
// Backup country data in the same JSON shape as REST Countries v3.1.
// The server uses it only if the API cannot be reached.
// It also works in the browser as a global "countries" variable.

const countries = [
  {
    name: { common: "India", official: "Republic of India", nativeName: { hin: { official: "भारत गणराज्य", common: "भारत" }, eng: { official: "Republic of India", common: "India" } } },
    capital: ["New Delhi"],
    flags: { png: "https://flagcdn.com/w320/in.png", svg: "https://flagcdn.com/in.svg", alt: "The flag of India has three equal horizontal bands of saffron, white and green, with a navy blue wheel in the centre." },
    currencies: { INR: { name: "Indian rupee", symbol: "₹" } },
    languages: { eng: "English", hin: "Hindi", tam: "Tamil" },
    region: "Asia",
    subregion: "Southern Asia",
    population: 1380004385
  },
  {
    name: { common: "Iraq", official: "Republic of Iraq", nativeName: { ara: { official: "جمهورية العراق", common: "العراق" } } },
    capital: ["Baghdad"],
    flags: { png: "https://flagcdn.com/w320/iq.png", svg: "https://flagcdn.com/iq.svg", alt: "The flag of Iraq has three equal horizontal bands of red, white and black, with green Arabic text in the white band." },
    currencies: { IQD: { name: "Iraqi dinar", symbol: "ع.د" } },
    languages: { ara: "Arabic", arc: "Aramaic", ckb: "Sorani" },
    region: "Asia",
    subregion: "Western Asia",
    population: 40222503
  },
  {
    name: { common: "Ireland", official: "Republic of Ireland", nativeName: { eng: { official: "Republic of Ireland", common: "Ireland" }, gle: { official: "Poblacht na hÉireann", common: "Éire" } } },
    capital: ["Dublin"],
    flags: { png: "https://flagcdn.com/w320/ie.png", svg: "https://flagcdn.com/ie.svg", alt: "The flag of Ireland has three equal vertical bands of green, white and orange." },
    currencies: { EUR: { name: "Euro", symbol: "€" } },
    languages: { eng: "English", gle: "Irish" },
    region: "Europe",
    subregion: "Northern Europe",
    population: 4994724
  },
  {
    name: { common: "Afghanistan", official: "Islamic Republic of Afghanistan", nativeName: { prs: { official: "جمهوری اسلامی افغانستان", common: "افغانستان" }, pus: { official: "د افغانستان اسلامي جمهوریت", common: "افغانستان" } } },
    capital: ["Kabul"],
    flags: { png: "https://flagcdn.com/w320/af.png", svg: "https://flagcdn.com/af.svg", alt: "The flag of Afghanistan has a white field with black Arabic text in the centre." },
    currencies: { AFN: { name: "Afghan afghani", symbol: "؋" } },
    languages: { prs: "Dari", pus: "Pashto", tuk: "Turkmen" },
    region: "Asia",
    subregion: "Southern Asia",
    population: 40218234
  },
  {
    name: { common: "Åland Islands", official: "Åland Islands", nativeName: { swe: { official: "Landskapet Åland", common: "Åland" } } },
    capital: ["Mariehamn"],
    flags: { png: "https://flagcdn.com/w320/ax.png", svg: "https://flagcdn.com/ax.svg", alt: "The flag of the Åland Islands has a blue field with a large gold-edged red cross." },
    currencies: { EUR: { name: "Euro", symbol: "€" } },
    languages: { swe: "Swedish" },
    region: "Europe",
    subregion: "Northern Europe",
    population: 29458
  },
  {
    name: { common: "Algeria", official: "People's Democratic Republic of Algeria", nativeName: { ara: { official: "الجمهورية الديمقراطية الشعبية الجزائرية", common: "الجزائر" } } },
    capital: ["Algiers"],
    flags: { png: "https://flagcdn.com/w320/dz.png", svg: "https://flagcdn.com/dz.svg", alt: "The flag of Algeria has two equal vertical bands of green and white, with a red crescent and star in the centre." },
    currencies: { DZD: { name: "Algerian dinar", symbol: "د.ج" } },
    languages: { ara: "Arabic" },
    region: "Africa",
    subregion: "Northern Africa",
    population: 44700000
  },
  {
    name: { common: "Angola", official: "Republic of Angola", nativeName: { por: { official: "República de Angola", common: "Angola" } } },
    capital: ["Luanda"],
    flags: { png: "https://flagcdn.com/w320/ao.png", svg: "https://flagcdn.com/ao.svg", alt: "The flag of Angola has two equal horizontal bands of red and black, with a yellow emblem in the centre." },
    currencies: { AOA: { name: "Angolan kwanza", symbol: "Kz" } },
    languages: { por: "Portuguese" },
    region: "Africa",
    subregion: "Middle Africa",
    population: 32866268
  },
  {
    name: { common: "Central African Republic", official: "Central African Republic", nativeName: { fra: { official: "République centrafricaine", common: "République centrafricaine" }, sag: { official: "Ködörösêse tî Bêafrîka", common: "Bêafrîka" } } },
    capital: ["Bangui"],
    flags: { png: "https://flagcdn.com/w320/cf.png", svg: "https://flagcdn.com/cf.svg", alt: "The flag of the Central African Republic has four horizontal bands of blue, white, green and yellow, crossed by a vertical red band, with a yellow star." },
    currencies: { XAF: { name: "Central African CFA franc", symbol: "Fr" } },
    languages: { fra: "French", sag: "Sango" },
    region: "Africa",
    subregion: "Middle Africa",
    population: 4829764
  },
  {
    name: { common: "Italy", official: "Italian Republic", nativeName: { ita: { official: "Repubblica italiana", common: "Italia" } } },
    capital: ["Rome"],
    flags: { png: "https://flagcdn.com/w320/it.png", svg: "https://flagcdn.com/it.svg", alt: "The flag of Italy has three equal vertical bands of green, white and red." },
    currencies: { EUR: { name: "Euro", symbol: "€" } },
    languages: { ita: "Italian" },
    region: "Europe",
    subregion: "Southern Europe",
    population: 59554023
  },
  {
    name: { common: "Jersey", official: "Bailiwick of Jersey", nativeName: { eng: { official: "Bailiwick of Jersey", common: "Jersey" }, fra: { official: "Bailliage de Jersey", common: "Jersey" }, nrf: { official: "Bailliage dé Jèrri", common: "Jèrri" } } },
    capital: ["Saint Helier"],
    flags: { png: "https://flagcdn.com/w320/je.png", svg: "https://flagcdn.com/je.svg", alt: "The flag of Jersey has a white field with a red diagonal cross and the island's coat of arms near the top." },
    currencies: { GBP: { name: "British pound", symbol: "£" }, JEP: { name: "Jersey pound", symbol: "£" } },
    languages: { eng: "English", fra: "French", nrf: "Jèrriais" },
    region: "Europe",
    subregion: "Northern Europe",
    population: 100800
  },
  {
    name: { common: "Ghana", official: "Republic of Ghana", nativeName: { eng: { official: "Republic of Ghana", common: "Ghana" } } },
    capital: ["Accra"],
    flags: { png: "https://flagcdn.com/w320/gh.png", svg: "https://flagcdn.com/gh.svg", alt: "The flag of Ghana has three equal horizontal bands of red, gold and green, with a black star in the centre." },
    currencies: { GHS: { name: "Ghanaian cedi", symbol: "₵" } },
    languages: { eng: "English" },
    region: "Africa",
    subregion: "Western Africa",
    population: 31072945
  },
  {
    name: { common: "Japan", official: "Japan", nativeName: { jpn: { official: "日本", common: "日本" } } },
    capital: ["Tokyo"],
    flags: { png: "https://flagcdn.com/w320/jp.png", svg: "https://flagcdn.com/jp.svg", alt: "The flag of Japan has a white field with a red circle in the centre." },
    currencies: { JPY: { name: "Japanese yen", symbol: "¥" } },
    languages: { jpn: "Japanese" },
    region: "Asia",
    subregion: "Eastern Asia",
    population: 125836021
  },
  {
    name: { common: "Brazil", official: "Federative Republic of Brazil", nativeName: { por: { official: "República Federativa do Brasil", common: "Brasil" } } },
    capital: ["Brasília"],
    flags: { png: "https://flagcdn.com/w320/br.png", svg: "https://flagcdn.com/br.svg", alt: "The flag of Brazil has a green field with a yellow diamond holding a blue globe of stars." },
    currencies: { BRL: { name: "Brazilian real", symbol: "R$" } },
    languages: { por: "Portuguese" },
    region: "Americas",
    subregion: "South America",
    population: 212559409
  },
  {
    name: { common: "Australia", official: "Commonwealth of Australia", nativeName: { eng: { official: "Commonwealth of Australia", common: "Australia" } } },
    capital: ["Canberra"],
    flags: { png: "https://flagcdn.com/w320/au.png", svg: "https://flagcdn.com/au.svg", alt: "The flag of Australia has a dark blue field with the Union Jack, a large white star and the Southern Cross." },
    currencies: { AUD: { name: "Australian dollar", symbol: "$" } },
    languages: { eng: "English" },
    region: "Oceania",
    subregion: "Australia and New Zealand",
    population: 25687041
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = countries;
}
