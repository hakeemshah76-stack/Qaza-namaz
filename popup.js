document.addEventListener('DOMContentLoaded', () => {
  const inputs = ['years', 'months', 'days', 'fidyaRate'].map(id => document.getElementById(id));
  
  const resDays = document.getElementById('res-days');
  const resFard = document.getElementById('res-fard');
  const resWitr = document.getElementById('res-witr');
  const resTotal = document.getElementById('res-total');
  const resFidya = document.getElementById('res-fidya');

  function updateCalculations() {
    const years = parseInt(document.getElementById('years').value) || 0;
    const months = parseInt(document.getElementById('months').value) || 0;
    const days = parseInt(document.getElementById('days').value) || 0;
    const fidyaRate = parseInt(document.getElementById('fidyaRate').value) || 0;

    // Calculate total days
    // 1 Year = 365 Days
    // 1 Month = 30 Days
    const totalDays = (years * 365) + (months * 30) + days;

    // Number of prayers per day that are missed
    const fardPerDay = 5; // Fajr, Dhuhr, Asr, Maghrib, Isha
    const witrPerDay = 1; // Witr is Wajib, requires qaza and fidya

    const totalFard = totalDays; // Number of times EVERY individual fard prayer is missed (e.g. 10 days = 10 Fajr, 10 Dhuhr...)
    const totalWitr = totalDays; // Number of times Witr is missed

    const grandTotalPrayers = totalDays * (fardPerDay + witrPerDay);
    const totalFidya = grandTotalPrayers * fidyaRate;

    // Helper to format numbers with commas (Urdu/PK locale style)
    const formatNumber = (num) => {
      return num.toLocaleString('en-US'); 
    };

    // Update UI
    resDays.innerText = formatNumber(totalDays);
    resFard.innerHTML = `${formatNumber(totalFard)} <span class="unit">مرتبہ</span>`;
    resWitr.innerHTML = `${formatNumber(totalWitr)} <span class="unit">مرتبہ</span>`;
    resTotal.innerText = formatNumber(grandTotalPrayers);
    resFidya.innerHTML = `${formatNumber(totalFidya)} <span class="unit">روپے</span>`;
  }

  // Add event listeners to all inputs to calculate in real-time
  inputs.forEach(input => {
    input.addEventListener('input', updateCalculations);
  });

  // Initial Calculation
  updateCalculations();
});
