// À compléter avec une IA générative, selon les étapes du sujet.
// v = [niveau normalisé, fréquence dominante normalisée, 8 fractions d'énergie].
function distance(a,b){
  let somme = 0;

  for (let i = 0; i < 10; i++) {
    somme += (a[i] - b[i]) ** 2;
  }

  return Math.sqrt(somme);
}  //throw new Error('TODO 1 : implémenter distance(a,b).');


function classify(samples,v,k,maxDistance){
  // TODO 2 : calculer les distances, trier, prendre k voisins, compter les votes.
  // Retour attendu : {label, votes:[n0,n1,n2], d: distance du plus proche}.
  // label = -1 si d > maxDistance OU absence de majorité stricte.
  throw new Error('TODO 2 : implémenter classify.');
}
