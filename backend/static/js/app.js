const btn = document.getElementById('detectBtn');
const textEl = document.getElementById('userText');
const resultEl = document.getElementById('result');

btn.addEventListener('click', async () => {
  const text = textEl.value.trim();
  resultEl.classList.remove('hidden');
  resultEl.className = "mt-4 rounded-xl border bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 p-4 text-gray-800 shadow-inner animate-fadeIn";
  resultEl.textContent = '⏳ Detecting...';

  btn.disabled = true;
  btn.classList.add("opacity-60", "cursor-not-allowed");

  try {
    const res = await fetch('/predict', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text })
    });

    const data = await res.json();
    if (!res.ok) {
      resultEl.textContent = `❌ Error: ${data.error || 'Something went wrong'}`;
      resultEl.classList.add("text-red-600", "font-medium");
    } else {
      const conf = data.confidence != null ? ` (${(data.confidence * 100).toFixed(1)}%)` : '';
      resultEl.innerHTML =
        `<span class="font-semibold text-blue-600">Language:</span> ${data.language}${conf}`;
      resultEl.classList.add("text-green-700", "font-medium");
    }
  } catch (e) {
    resultEl.textContent = '⚠️ Network error. Is the server running?';
    resultEl.classList.add("text-yellow-700", "font-medium");
  } finally {
    btn.disabled = false;
    btn.classList.remove("opacity-60", "cursor-not-allowed");
  }
});
