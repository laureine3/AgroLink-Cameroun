/* ============================================================
   AGROLINK CAMEROUN — main.js
   Interactions JavaScript de la page
   Équipe WebForce — Fred & Alex — 2026
   ============================================================ */

/*
  QU'EST-CE QUE JAVASCRIPT ?
  JavaScript (JS) rend la page INTERACTIVE.
  HTML = la structure (le squelette)
  CSS  = le style (les habits)
  JS   = le comportement (les actions)
*/


/* ===================================================
   1. MENU BURGER (ouverture/fermeture sur mobile)
   =================================================== */

/*
  document.getElementById() = cherche un élément HTML
  par son attribut id="..."
*/
const burger = document.getElementById('burger');
const nav    = document.querySelector('.navbar__nav');
/*
  querySelector = cherche le premier élément
  qui correspond à la classe CSS donnée
*/

/* Si le bouton burger existe sur la page */
if (burger && nav) {

  /* Ajoute un "écouteur d'événement" sur le bouton */
  burger.addEventListener('click', function() {
    /*
      addEventListener('click', ...) = quand on clique
      sur l'élément, exécute la fonction
    */

    /* toggle = ajoute la classe si absente, la retire si présente */
    burger.classList.toggle('ouvert');
    nav.classList.toggle('ouvert');
    /*
      La classe "ouvert" est définie dans style.css
      Quand elle est ajoutée : le menu s'affiche
      Quand elle est retirée : le menu se cache
    */

    /* Met à jour l'attribut accessibilité */
    const estOuvert = nav.classList.contains('ouvert');
    burger.setAttribute('aria-expanded', estOuvert);
    /*
      aria-expanded = dit aux lecteurs d'écran
      si le menu est ouvert ou fermé
    */
  });

  /* Ferme le menu quand on clique sur un lien */
  const liensNav = nav.querySelectorAll('.navbar__link');
  liensNav.forEach(function(lien) {
    lien.addEventListener('click', function() {
      burger.classList.remove('ouvert');
      nav.classList.remove('ouvert');
      burger.setAttribute('aria-expanded', 'false');
    });
  });
}


/* ===================================================
   2. FILTRES DE CATÉGORIES (sélection active)
   =================================================== */

/*
  querySelectorAll = retourne TOUS les éléments
  qui correspondent (une liste)
*/
const chips = document.querySelectorAll('.filter-chip');

chips.forEach(function(chip) {
  chip.addEventListener('click', function() {

    /* Retire la classe "actif" de tous les chips */
    chips.forEach(function(c) {
      c.classList.remove('filter-chip--actif');
    });

    /* Ajoute la classe "actif" sur celui qu'on a cliqué */
    this.classList.add('filter-chip--actif');
    /*
      "this" = l'élément sur lequel on a cliqué
    */
  });
});


/* ===================================================
   3. FERMER LE MENU EN CLIQUANT EN DEHORS
   =================================================== */

document.addEventListener('click', function(evenement) {
  /*
    On écoute les clics sur toute la page (document)
    evenement = toutes les infos sur le clic
  */

  if (!burger || !nav) return;
  /* Si les éléments n'existent pas, on arrête */

  const cliqueEnDehors = !burger.contains(evenement.target) &&
                         !nav.contains(evenement.target);
  /*
    contains() = vérifie si l'élément cliqué
    est à l'intérieur du burger ou du nav
  */

  if (cliqueEnDehors && nav.classList.contains('ouvert')) {
    /* Si clic en dehors ET menu ouvert → on ferme */
    burger.classList.remove('ouvert');
    nav.classList.remove('ouvert');
    burger.setAttribute('aria-expanded', 'false');
  }
});


/* ===================================================
   4. ANIMATION D'APPARITION AU SCROLL
   Les cartes apparaissent progressivement
   quand on fait défiler la page
   =================================================== */

/*
  IntersectionObserver = observe quand un élément
  entre dans la zone visible de l'écran
*/
const observateur = new IntersectionObserver(
  function(entrees) {
    entrees.forEach(function(entree) {
      if (entree.isIntersecting) {
        /* isIntersecting = l'élément est visible */
        entree.target.classList.add('visible');
        /*
          On ajoute la classe "visible"
          Le CSS s'occupe de l'animation (voir style.css)
        */
        observateur.unobserve(entree.target);
        /* unobserve = arrête d'observer cet élément
           (pas besoin d'animer 2 fois) */
      }
    });
  },
  { threshold: 0.1 }
  /*
    threshold 0.1 = déclenche quand 10% de l'élément
    est visible dans l'écran
  */
);

/* Observe toutes les cartes annonces et catégories */
document.querySelectorAll('.carte-annonce, .categorie-carte').forEach(
  function(element) {
    element.classList.add('a-animer');
    /* On prépare l'élément pour l'animation */
    observateur.observe(element);
    /* On commence à l'observer */
  }
);

/* ===================================================
   FIN DU FICHIER main.js
   =================================================== */
