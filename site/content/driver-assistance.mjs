const results = [
  {car:'BMW i5', pack:'Driving Assistant Professional', grade:['Très bon','Very Good'], competence:76, backup:90, sheet:'83379/bmw-i5-2024-a020.pdf'},
  {car:'Volkswagen ID.7', pack:'Travel Assist', grade:['Bon','Good'], competence:70, backup:80, sheet:'83434/vw-id-7-2024-a021.pdf'},
  {car:'Mercedes-Benz C 300 Estate', pack:'Active Distance Assist DISTRONIC', grade:['Très bon','Very Good'], competence:85, backup:97, sheet:'83376/mercedes-benz-c-class-2024-a022.pdf'},
  {car:'Volvo EC40', pack:'Pilot Assist', grade:['Bon','Good'], competence:66, backup:78, sheet:'83377/volvo-ec40-2024-a019.pdf'}
];

export function compareAssistance(lang) {
  const en = lang === 'en';
  const t = (fr,english) => en ? english : fr;
  const source = t('Lire la fiche','Read test sheet');
  const rows = [
    [t('Équipement testé','Tested package'),car=>car.pack],
    [t('Appréciation globale','Overall grade'),car=>car.grade[en?1:0]],
    [t('Compétence d’assistance','Assistance competence'),car=>car.competence+' %'],
    [t('Secours de sécurité','Safety backup'),car=>car.backup+' %'],
    ['Euro NCAP',car=>`<a href="https://euroncap.blob.core.windows.net/media/${car.sheet}" aria-label="${source} · ${car.car}">${source}</a>`]
  ];
  const selector=(label,selected)=>`<label>${label}<select>${results.map((car,i)=>`<option value="${i}"${i===selected?' selected':''}>${car.car}</option>`).join('')}</select></label>`;
  return `<section class="adas-compare" id="comparaison" aria-labelledby="adas-title">
    <h2 id="adas-title">${t('Comparer deux équipements','Compare two packages')}</h2>
    <div class="adas-controls" hidden>${selector(t('Première voiture','First car'),0)}${selector(t('Seconde voiture','Second car'),1)}
    <button class="button dark" type="button" aria-pressed="false" data-all="${t('Voir les quatre modèles','Show all four cars')}" data-pair="${t('Revenir au duo','Show selected pair')}">${t('Voir les quatre modèles','Show all four cars')}</button></div>
    <div class="adas-scroll" role="region" aria-label="${t('Tableau des résultats','Results table')}" tabindex="0"><table><caption>${t('Assistance sur autoroute · Essais Euro NCAP, octobre 2024','Highway assistance · Euro NCAP tests, October 2024')}</caption><thead><tr><th scope="col">${t('Critère','Criterion')}</th>${results.map((car,i)=>`<th scope="col" data-car="${i}">${car.car}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(([name,cell])=>`<tr><th scope="row">${name}</th>${results.map((car,i)=>`<td data-car="${i}">${cell(car)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="adas-status" aria-live="polite"></p>
  </section><script src="/assets/driver-assistance.js" defer></script>`;
}
