const threshold = 0.5;
let model;

toxicity.load(threshold).then(m => {
  model = m;
  console.log("Modelo de detección de toxicidad cargado correctamente.");
});

document.getElementById('classifyBtn').addEventListener('click', async () => {
  const text = document.getElementById('userInput').value;
  if (!text.trim() || !model) return;

  const predictions = await model.classify([text]);
  const resultRow = document.createElement('tr');

  const textCell = document.createElement('td');
  textCell.textContent = text;
  resultRow.appendChild(textCell);

  const labels = [
    'identity_attack',
    'insult',
    'obscene',
    'severe_toxicity',
    'sexual_explicit',
    'threat',
    'toxicity'
  ];

  labels.forEach(label => {
    const pred = predictions.find(p => p.label === label);
    const value = pred ? pred.results[0].match : false;
    const cell = document.createElement('td');
    cell.textContent = value ? 'true' : 'false';
    cell.className = value ? 'true' : 'false';
    resultRow.appendChild(cell);
  });

  document.getElementById('resultsBody').appendChild(resultRow);
  document.getElementById('userInput').value = '';
});
