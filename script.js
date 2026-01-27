function getSunSign(month, day) {
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return "Acuario";
  if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) return "Piscis";
  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return "Aries";
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return "Tauro";
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return "Géminis";
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return "Cáncer";
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return "Leo";
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return "Virgo";
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return "Libra";
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return "Escorpio";
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return "Sagitario";
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return "Capricornio";
}

function getRisingSign(hour) {
  if (hour >= 6 && hour < 8) return "Aries";
  if (hour >= 8 && hour < 10) return "Tauro";
  if (hour >= 10 && hour < 12) return "Géminis";
  if (hour >= 12 && hour < 14) return "Cáncer";
  if (hour >= 14 && hour < 16) return "Leo";
  if (hour >= 16 && hour < 18) return "Virgo";
  if (hour >= 18 && hour < 20) return "Libra";
  if (hour >= 20 && hour < 22) return "Escorpio";
  if (hour >= 22 || hour < 2) return "Sagitario";
  if (hour >= 2 && hour < 4) return "Capricornio";
  if (hour >= 4 && hour < 6) return "Acuario";
  return "Piscis";
}

const signMap = {
  "Aries": "aries", "Tauro": "taurus", "Géminis": "gemini",
  "Cáncer": "cancer", "Leo": "leo", "Virgo": "virgo",
  "Libra": "libra", "Escorpio": "scorpio", "Sagitario": "sagittarius",
  "Capricornio": "capricorn", "Acuario": "aquarius", "Piscis": "pisces"
};

document.getElementById('birthForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const date = document.getElementById('date').value;
  const time = document.getElementById('time').value;
  const city = document.getElementById('city').value;

  const [y, m, d] = date.split('-').map(Number);
  const [h, min] = time.split(':').map(Number);

  const sun = getSunSign(m, d);
  const rising = getRisingSign(h);

  document.getElementById('sign').textContent = sun;
  document.getElementById('rising').textContent = rising;

  // Predicción
  try {
    const res = await fetch(`https://horoscope-api.vercel.app/horoscope/${signMap[sun]}`);
    const data = await res.json();
    document.getElementById('prediction').textContent = data.horoscope || "Las estrellas están en silencio...";
  } catch {
    document.getElementById('prediction').textContent = "🔮 Las estrellas están calladas hoy...";
  }

  document.getElementById('advice').innerHTML = `<p><strong>Consejo:</strong> Tu Sol en ${sun} y Ascendente en ${rising} te guían hoy.</p>`;
  document.getElementById('result').classList.remove('hidden');
});