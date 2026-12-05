# MONIA - application de collecte

Application web pour enregistrer les phrases en Waci. Elle marche sur PC (Chrome, Edge) et iPhone (Safari).
Tout reste sur l'appareil : rien n'est envoyé sur Internet. Les sons sont convertis en WAV mono 16 kHz, 16 bits.

## 1. Essayer sur le PC (le plus simple)

Python doit être installé (vérifier : `python --version`). Dans PowerShell :

```powershell
cd C:\Users\HP\Desktop\MONIA\app_collecte
powershell -ExecutionPolicy Bypass -File .\lancer.ps1
```

Le navigateur s'ouvre sur http://localhost:8000. Autorisez le micro quand il le demande.
Pour arrêter : dans la fenêtre PowerShell, touches Ctrl + C.
Ne double-cliquez pas sur index.html : le micro ne marcherait pas.

## 2. Utiliser sur iPhone

Le micro de Safari exige une adresse HTTPS. Option gratuite : GitHub Pages (je n'ai rien publié).

1. Créer un compte GitHub et un dépôt PUBLIC (ex. `monia-collecte`).
2. Mettre dans ce dépôt le contenu du dossier `app_collecte` (fichiers `index.html`, `app.js`, `outils.js`, `style.css`, `sw.js`, dossier `data`).
3. Dans le dépôt : Settings > Pages > Source : branche `main`, dossier `/ (root)` > Save.
4. Ouvrir sur l'iPhone l'adresse `https://VOTRE-NOM.github.io/monia-collecte/` dans Safari.
5. Ouvrir une première fois avec Internet : la page se garde ensuite en mémoire et marche sans connexion.
6. Option : bouton Partager > « Sur l'écran d'accueil ».

Attention : le dépôt public rend visibles les phrases (corpus) mais PAS les enregistrements, qui restent sur l'appareil.

## 3. Mettre à jour les phrases

Après avoir modifié `..\corpus\phrases.csv` :

```powershell
cd C:\Users\HP\Desktop\MONIA\app_collecte
powershell -ExecutionPolicy Bypass -File .\mettre_a_jour_phrases.ps1
```

Puis, si l'application est sur GitHub, remettre le fichier `data/phrases.csv` à jour dans le dépôt.
Les phrases sont repérées par leur numéro (id) : n'en changez pas l'ordre ni les numéros une fois la collecte commencée.

## 4. Utilisation

1. Créer un locuteur (code, sexe, âge, région) et cocher le consentement.
2. Lire la phrase, toucher Enregistrer, la dire en Waci, toucher Arrêter.
3. Réécouter, puis Valider (on reste sur la phrase ; toucher « Phrase suivante » pour continuer) ou Recommencer.
4. L'application reprend où vous vous êtes arrêté. « Liste » permet de revenir à une phrase.
5. Si un avertissement apparaît (trop court, silence, son saturé), refaites la prise ou touchez « Valider quand même ».
6. Rien n'est jamais supprimé : une prise remplacée ou recommencée est gardée comme rejetée.

Option (Réglages / Export) : enregistrer aussi la phrase française lue à voix haute (fichiers `_fr.wav`). Désactivée par défaut.

## 4 bis. Plusieurs façons de dire une phrase (version 1.2)

En Waci, une phrase peut souvent se dire de plusieurs façons. Quand une phrase a une prise validée, le bouton
« + Autre façon de dire » permet d'enregistrer une variante (Façon 2, 3… jusqu'à 5). Les boutons « Façon 1 », « Façon 2 »…
permettent de passer de l'une à l'autre, de les réécouter ou de les recommencer. Recommencer ne concerne que la façon affichée ;
valider une façon ne touche jamais aux autres. Les prises recommencées sont gardées comme rejetées (jamais supprimées).
Les enregistrements faits avant la version 1.2 sont la « Façon 1 » : rien ne change pour eux. Le compteur de progression
compte les phrases qui ont au moins la Façon 1.

Format d'export des variantes : Façon 1 = `<id>.wav` (comme avant), Façon n = `<id>_v<n>.wav`, et un fichier
`enregistrements/<code>/prises.csv` (colonnes `id_phrase,variante,piste,fichier,duree_s,date`) liste les prises actives.

## 5. Exporter

Réglages / Export > Préparer l'export > Partager (iPhone) ou Télécharger le ZIP (PC).
Le ZIP contient :

- `enregistrements/locuteurs.csv`
- `enregistrements/<code>/<id>.wav` (et `<id>_fr.wav` si l'option est active, `<id>_v2.wav`… pour les autres façons)
- `enregistrements/<code>/prises.csv`
- `enregistrements/_rejetes/<code>/<id>_<numéro>.wav` (`<id>_v2_<numéro>.wav` pour une autre façon)

Pour l'ajouter au projet, extraire le ZIP dans `C:\Users\HP\Desktop\MONIA` (fusionner les dossiers). Si `locuteurs.csv` existe déjà, ne l'écrasez pas : copiez-y seulement les nouvelles lignes.

```powershell
Expand-Archive -Path "$HOME\Downloads\monia_export_AAAAMMJJ-HHMM.zip" -DestinationPath "$HOME\Desktop\MONIA\export_temp"
```

Exportez souvent : sur iPhone, Safari peut effacer les données d'un site peu utilisé.

## 6. Tester le code (facultatif)

```powershell
cd C:\Users\HP\Desktop\MONIA\app_collecte
node tests\test_outils.js .
```
(`node` doit être installé ; le test crée `sinus.wav` et `test.zip` dans le dossier.)
