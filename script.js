const classifications = [
  { max: 18.49, label: 'Abaixo do Peso', desc: 'Seu IMC indica peso abaixo do recomendado.', color: 'color-blue', gauge: 8 },
  { max: 24.99, label: 'Peso Normal', desc: 'Parabéns! Seu peso está dentro da faixa saudável.', color: 'color-green', gauge: 30 },
  { max: 29.99, label: 'Sobrepeso', desc: 'Seu IMC indica sobrepeso. Atenção à dieta.', color: 'color-yellow', gauge: 52 },
  { max: 34.99, label: 'Obesidade Grau I', desc: 'Obesidade leve. Consulte um profissional de saúde.', color: 'color-orange', gauge: 68 },
  { max: 39.99, label: 'Obesidade Grau II', desc: 'Obesidade moderada. Acompanhamento médico indicado.', color: 'color-red', gauge: 82 },
  { max: Infinity, label: 'Obesidade Grau III', desc: 'Obesidade grave. Busque orientação médica urgente.', color: 'color-dark', gauge: 94 },
];

function calcular() {
  const weightInput = document.getElementById('weight');
  const heightInput = document.getElementById('height');
  const errorEl = document.getElementById('error');
  const resultEl = document.getElementById('result');

  const weight = parseFloat(weightInput.value);
  const height = parseFloat(heightInput.value);

  if (!weight || !height || weight <= 0 || height <= 0 || weight > 500 || height > 300) {
    errorEl.style.display = 'block';
    resultEl.style.display = 'none';
    return;
  }
  errorEl.style.display = 'none';

  const heightM = height / 100;
  const imc = weight / (heightM * heightM);

  const cls = classifications.find(c => imc <= c.max);

  document.getElementById('imcValue').textContent = imc.toFixed(1);
  document.getElementById('imcValue').className = 'imc-value ' + cls.color;
  document.getElementById('imcLabel').textContent = cls.label;
  document.getElementById('imcLabel').className = 'imc-label ' + cls.color;
  document.getElementById('imcDesc').textContent = cls.desc;

  document.getElementById('gaugeMarker').style.left = cls.gauge + '%';

  const rows = document.querySelectorAll('#tableBody tr');
  rows.forEach(row => {
    row.classList.remove('active');
    const min = parseFloat(row.dataset.min);
    const max = parseFloat(row.dataset.max);
    if (imc >= min && imc <= max) row.classList.add('active');
  });

  resultEl.style.display = 'block';
  resultEl.style.animation = 'none';
  resultEl.offsetHeight;
  resultEl.style.animation = '';
}

document.addEventListener('keydown', e => {
  if (e.key === 'Enter') calcular();
});
