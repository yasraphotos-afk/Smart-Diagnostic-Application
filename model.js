// À compléter avec une IA générative, selon les étapes du sujet.
// v = [niveau normalisé, fréquence dominante normalisée, 8 fractions d'énergie].

function distance(a, b) {
  let somme = 0;

  for (let i = 0; i < 10; i++) {
    somme += (a[i] - b[i]) ** 2;
  }

  return Math.sqrt(somme);
}

function classify(samples,v,k,maxDistance){
  // TODO 2 : calculer les distances, trier, prendre k voisins, compter les votes.
  // Retour attendu : {label, votes:[n0,n1,n2], d: distance du plus proche}.
  // label = -1 si d > maxDistance OU absence de majorité stricte.

  if (samples.length < k) {
    throw new Error("Nombre d'exemples inférieur à k.");
  }

  // Calculer les distances et trier les exemples
  const voisins = samples
    .map(sample => ({
      label: sample.label,
      d: distance(sample.v, v)
    }))
    .sort((a, b) => a.d - b.d)
    .slice(0, k);

  // Compter les votes des trois classes
  const votes = [0, 0, 0];

  voisins.forEach(voisin => {
    votes[voisin.label]++;
  });

  // Distance du plus proche voisin
  const d = voisins[0].d;

  // Classe ayant le plus de votes
  const labelMajoritaire = votes.indexOf(Math.max(...votes));

  // Vérifier la majorité stricte
  const majorite = votes[labelMajoritaire] > k / 2;

  // Rejeter si distance trop grande ou absence de majorité
  const label = (d > maxDistance || !majorite)
    ? -1
    : labelMajoritaire;

  return { label, votes, d };
}
