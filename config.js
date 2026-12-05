/* MONIA - réglages de l'envoi automatique vers le Google Drive du responsable.
   url_envoi : adresse de la « web app » Google (finit par /exec). Laissée vide = pas d'envoi,
   l'application fonctionne alors exactement comme avant (export ZIP à la main).
   cle_projet : doit être IDENTIQUE à CLE_PROJET dans google_drive/Code.gs (simple filtre anti-spam,
   ce n'est pas un vrai mot de passe). */
window.MONIA_CONFIG = {
  url_envoi: '',
  cle_projet: 'monia-waci-2026'
};
