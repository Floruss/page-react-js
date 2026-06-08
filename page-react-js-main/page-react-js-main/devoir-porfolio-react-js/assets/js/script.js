/* --- 1. Sélection des éléments du DOM --- */
const form         = document.querySelector('#comment-form');
const inputName    = document.querySelector('#input-name');
const inputComment = document.querySelector('#input-comment');
const errorMsg     = document.querySelector('#error-msg');
const commentsList = document.querySelector('#comments-list');

/* --- 2. Affichage de l'état vide au chargement --- */
afficherEtatVide();

/* --- 3. Écoute de la soumission du formulaire --- */
form.addEventListener('submit', function (event) {
  event.preventDefault();

  const nom        = inputName.value.trim();
  const commentaire = inputComment.value.trim();

  /* Validation du champ Nom */
  if (nom.length < 2) {
    afficherErreur('Le nom doit contenir au moins 2 caractères.');
    return;
  }

  /* Validation du champ Commentaire */
  if (commentaire.length < 10) {
    afficherErreur('Le commentaire doit contenir au moins 10 caractères.');
    return;
  }

  /* Formulaire valide */
  masquerErreur();
  ajouterCommentaire(nom, commentaire);
  form.reset();
});

/* --- 4. Afficher un message d'erreur --- */
function afficherErreur(message) {
  errorMsg.textContent = message;
  errorMsg.classList.add('visible');
}

/* --- 5. Masquer le message d'erreur --- */
function masquerErreur() {
  errorMsg.textContent = '';
  errorMsg.classList.remove('visible');
}

/* --- 6. Créer et insérer un commentaire --- */
function ajouterCommentaire(nom, texte) {
  /* Supprimer le message "aucun commentaire" s'il est présent */
  const etatVide = commentsList.querySelector('.empty-msg');
  if (etatVide) {
    etatVide.remove();
  }

  /* Carte du commentaire */
  const article = document.createElement('article');
  article.classList.add('comment-item');

  /* En-tête : auteur + bouton supprimer */
  const head = document.createElement('div');
  head.classList.add('comment-head');

  const auteur = document.createElement('span');
  auteur.classList.add('comment-author');
  auteur.textContent = nom;

  const btnSupprimer = document.createElement('button');
  btnSupprimer.classList.add('btn-delete');
  btnSupprimer.textContent = '🗑 Supprimer';
  btnSupprimer.setAttribute('type', 'button');
  btnSupprimer.setAttribute('aria-label', 'Supprimer le commentaire de ' + nom);

  /* Écouteur sur le bouton Supprimer */
  btnSupprimer.addEventListener('click', function () {
    article.remove();
    if (commentsList.children.length === 0) {
      afficherEtatVide();
    }
  });

  head.appendChild(auteur);
  head.appendChild(btnSupprimer);

  /* Corps : texte du commentaire */
  const corps = document.createElement('p');
  corps.classList.add('comment-body');
  corps.textContent = texte;

  /* Assemblage */
  article.appendChild(head);
  article.appendChild(corps);

  /* Insertion en tête de liste (plus récent en premier) */
  commentsList.prepend(article);
}

/* --- 7. Afficher l'état vide --- */
function afficherEtatVide() {
  const p = document.createElement('p');
  p.classList.add('empty-msg');
  p.textContent = 'Aucun commentaire pour l\'instant. Soyez le premier !';
  commentsList.appendChild(p);
}
