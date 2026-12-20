const API = 'http://127.0.0.1:8080/api/livres';
const ENTETES = {
  'Accept': 'application/json',
  'Content-Type': 'application/json'
};

const corps = document.getElementById('liste-livres');
const zoneMessage = document.getElementById('message');
const zoneErreurs = document.getElementById('erreurs-form');
const formulaire = document.getElementById('form-livre');
const modal = new bootstrap.Modal(document.getElementById('modal-livre'));
let livres = [];

function echapper(texte) {
  const div = document.createElement('div');
  div.textContent = texte;
  return div.innerHTML;
}

function afficherMessage(type, texte) {
  zoneMessage.innerHTML =
    `<div class="alert alert-${type} alert-dismissible fade show">` +
    `${echapper(texte)}<button class="btn-close" data-bs-dismiss="alert"></button></div>`;
}

// Lecture : GET /api/livres
async function chargerLivres() {
  try {
    const reponse = await fetch(API, { headers: ENTETES });
    if (!reponse.ok) throw new Error('Erreur ' + reponse.status);
    livres = await reponse.json();
    afficherLivres();
  } catch (erreur) {
    afficherMessage('danger', 'Impossible de charger le catalogue : ' + erreur.message);
  }
}

function afficherLivres() {
  if (livres.length === 0) {
    corps.innerHTML = '<tr><td colspan="6" class="text-center text-muted">Aucun livre</td></tr>';
    return;
  }
  corps.innerHTML = livres.map(l => `
    <tr>
      <td>${l.id}</td>
      <td>${echapper(l.titre)}</td>
      <td>${echapper(l.auteur)}</td>
      <td>${Number(l.prix).toFixed(2)}</td>
      <td>${l.quantite}</td>
      <td>
        <button class="btn btn-sm btn-warning" data-action="modifier" data-id="${l.id}">Modifier</button>
        <button class="btn btn-sm btn-danger" data-action="supprimer" data-id="${l.id}">Supprimer</button>
      </td>
    </tr>`).join('');
}

function ouvrirFormulaire(livre) {
  zoneErreurs.innerHTML = '';
  formulaire.reset();
  document.getElementById('livre-id').value = livre ? livre.id : '';
  document.getElementById('modal-titre').textContent = livre ? 'Modifier le livre' : 'Ajouter un livre';
  if (livre) {
    document.getElementById('titre').value = livre.titre;
    document.getElementById('auteur').value = livre.auteur;
    document.getElementById('prix').value = livre.prix;
    document.getElementById('quantite').value = livre.quantite;
  }
  modal.show();
}

// Création (POST) et modification (PUT)
formulaire.addEventListener('submit', async (e) => {
  e.preventDefault();
  zoneErreurs.innerHTML = '';
  const id = document.getElementById('livre-id').value;
  const donnees = {
    titre: document.getElementById('titre').value,
    auteur: document.getElementById('auteur').value,
    prix: document.getElementById('prix').value,
    quantite: document.getElementById('quantite').value
  };

  try {
    const reponse = await fetch(id ? `${API}/${id}` : API, {
      method: id ? 'PUT' : 'POST',
      headers: ENTETES,
      body: JSON.stringify(donnees)
    });
    const resultat = await reponse.json();

    if (reponse.status === 422) {
      const liste = Object.values(resultat.errors).flat()
        .map(m => `<li>${echapper(m)}</li>`).join('');
      zoneErreurs.innerHTML = `<div class="alert alert-danger"><ul class="mb-0">${liste}</ul></div>`;
      return;
    }
    if (!reponse.ok) throw new Error(resultat.message || 'Erreur ' + reponse.status);

    modal.hide();
    afficherMessage('success', id ? 'Livre modifié avec succès.' : 'Livre ajouté avec succès.');
    chargerLivres();
  } catch (erreur) {
    zoneErreurs.innerHTML = `<div class="alert alert-danger">${echapper(erreur.message)}</div>`;
  }
});

// Suppression : DELETE /api/livres/{id}
async function supprimerLivre(id) {
  if (!confirm('Voulez-vous vraiment supprimer ce livre ?')) return;
  try {
    const reponse = await fetch(`${API}/${id}`, { method: 'DELETE', headers: ENTETES });
    const resultat = await reponse.json();
    if (!reponse.ok) throw new Error(resultat.message || 'Erreur ' + reponse.status);
    afficherMessage('success', 'Livre supprimé avec succès.');
    chargerLivres();
  } catch (erreur) {
    afficherMessage('danger', 'Suppression impossible : ' + erreur.message);
  }
}

document.getElementById('btn-ajouter').addEventListener('click', () => ouvrirFormulaire(null));

corps.addEventListener('click', (e) => {
  const bouton = e.target.closest('button[data-action]');
  if (!bouton) return;
  const id = Number(bouton.dataset.id);
  if (bouton.dataset.action === 'modifier') {
    ouvrirFormulaire(livres.find(l => l.id === id));
  } else {
    supprimerLivre(id);
  }
});

chargerLivres();