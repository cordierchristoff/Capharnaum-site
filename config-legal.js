/* =====================================================================
   VEILLEUSE - INFORMATIONS LÉGALES (fichier à modifier vous-même)
   =====================================================================

   À QUOI ÇA SERT
   La page « Informations légales » de l'application contient des mentions
   « [À compléter] ». Ce fichier permet de les remplacer par vos vraies
   informations, sans toucher au reste de l'application.

   COMMENT S'EN SERVIR, EN 3 ÉTAPES
   1. Dans Hostinger : Fichiers > Gestionnaire de fichiers > public_html,
      clic droit sur ce fichier > Modifier.
   2. Écrivez votre texte ENTRE les deux guillemets de chaque ligne.
      Une ligne laissée vide ("") affiche « [À compléter] » dans l'application.
      Exemples : editor: "Association Veilleuse"   contact: "contact@exemple.fr"
      host: "Hostinger International Ltd, Larnaca, Chypre"   datacenter: "en France"
   3. Enregistrez, puis rechargez l'application (Ctrl+Maj+R).

   Gardez les guillemets, la virgule à la fin de chaque ligne (sauf la dernière)
   et les accolades { }. Ne mettez pas de guillemet " à l'intérieur d'un texte.
   ===================================================================== */
window.VEILLEUSE_LEGAL = {

  /* Date ou numéro de version des textes. */
  version: "",

  /* ÉDITEUR : la personne ou l'association responsable de l'application. */
  editor: "",
  address: "",
  contact: "",

  /* Le nom de la personne qui répond du contenu publié. */
  director: "",

  /* HÉBERGEUR : le service qui conserve les données (ici Hostinger). */
  host: "",

  /* Le pays où se trouvent les serveurs, si vous l'avez choisi dans hPanel. */
  datacenter: "",

  /* Accord sur le traitement des données avec l'hébergeur (voir hPanel). */
  dpa: "",

  /* Services extérieurs utilisés : les polices de caractères et la bibliothèque PDF. */
  transfers: "",

  /* ----- TEXTES COMPLETS (facultatif) -----
     Les pages « Mentions légales », « Politique de confidentialité »,
     « Conditions d'utilisation », « Vos droits », « Rétractation » et « Cookies »
     ont déjà un texte par défaut (à faire relire par un juriste). Pour en remplacer un,
     décommentez la ligne et écrivez votre texte entre les accents graves ` `.
     Syntaxe : une ligne vide sépare les paragraphes ; « ## Titre » fait un intertitre ;
     les lignes qui commencent par « - » font une liste ; {{editor}}, {{contact}},
     {{host}}… sont remplacés par les champs ci-dessus.
  */
  pages: {
    // mentions: `## Éditeur\nNom : {{editor}}`,
    // confidentialite: ``,
    // cgu: ``,
    // droits: ``,
    // retractation: ``,
    // cookies: ``
  },

  /* ----- PAGES SUPPLÉMENTAIRES (facultatif) -----
     Ajoutez autant de pages que nécessaire, par exemple :
     extra: [ { title: "Charte de modération", text: `Texte de la page…` } ]
  */
  extra: []
};
