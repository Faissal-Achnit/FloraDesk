# FloraDesk
<<<<<<< HEAD
# FloraDesk
=======
>>>>>>> faff6f0c3334ce3ad705c8508361c31d0c12e4db

**Un gestionnaire d'inventaire de pépinière léger, avec météo en temps réel et conseils d'entretien, développé en HTML, CSS et JavaScript natifs.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)
![Open-Meteo](https://img.shields.io/badge/API-Open--Meteo-2F80ED)
![Déployé](https://img.shields.io/badge/D%C3%A9ploy%C3%A9-GitHub%20Pages-222?logo=github)

**Démo en ligne :** [faissal-achnit.github.io/FloraDesk](https://faissal-achnit.github.io/FloraDesk/)

---

## Sommaire

- [Présentation](#présentation)
- [Captures d'écran](#captures-décran)
- [Fonctionnalités principales](#fonctionnalités-principales)
- [Technologies utilisées](#technologies-utilisées)
- [Architecture du projet](#architecture-du-projet)
- [Installation](#installation)
- [Lancer le projet](#lancer-le-projet)
- [Intégration de l'API](#intégration-de-lapi)
- [Fonctionnement de l'application](#fonctionnement-de-lapplication)
- [Gestion des données](#gestion-des-données)
- [Validation et gestion des erreurs](#validation-et-gestion-des-erreurs)
- [Design responsive](#design-responsive)
- [Améliorations futures](#améliorations-futures)
- [Auteur](#auteur)
- [Licence](#licence)

---

## Présentation

Les petites pépinières suivent souvent leur stock sur papier ou dans des tableurs. Il devient alors difficile de savoir d'un coup d'œil combien de références sont disponibles, quelles plantes sont presque épuisées et quelle est la valeur de l'inventaire. Les plantes d'extérieur dépendent aussi de la météo locale, qui influence les décisions d'entretien quotidiennes comme l'arrosage.

**FloraDesk** réunit ces besoins dans un tableau de bord unique, directement dans le navigateur. Il permet au responsable d'une pépinière de :

- gérer l'inventaire des plantes (ajout, modification, suppression) ;
- suivre les indicateurs clés (références, unités totales, valeur totale du stock) ;
- être alerté lorsqu'une plante atteint un niveau de stock critique ;
- consulter la météo actuelle d'une ville et obtenir un conseil d'entretien simple.

L'application s'exécute entièrement dans le navigateur, sans backend ni étape de compilation.

> FloraDesk est un projet de formation (YouCode). Son périmètre fonctionnel suit le cahier des charges du projet.

## Captures d'écran

<!-- Ajoutez vos captures dans un dossier `assets/screenshots/`, puis décommentez : -->
<!--
![Tableau de bord](assets/screenshots/dashboard.png)
![Modale d'ajout](assets/screenshots/add-plant.png)
-->

*Captures d'écran à venir. En attendant, essayez la [démo en ligne](https://faissal-achnit.github.io/FloraDesk/).*

## Fonctionnalités principales

**Tableau de bord**
- KPIs calculés dynamiquement avec `filter` et `reduce` :
  - nombre total de références,
  - quantité globale d'unités en stock,
  - valeur financière totale de l'inventaire (MAD).

**Widget météo**
- Météo actuelle d'une ville choisie (température, vent, humidité) via Open-Meteo.
- Un conseil d'entretien simple déduit des conditions météo.
- État de chargement et message d'erreur clair en cas d'échec.

**Gestion de l'inventaire (CRUD)**
- Les plantes sont chargées depuis un fichier local `plants.json`, puis manipulées en mémoire.
- Grille responsive de cartes, mise à jour sans rechargement de page.
- **Badge « Stock critique »** affiché automatiquement lorsque `quantity <= 5`.
- Ajout d'une plante via un formulaire validé.
- Modification d'une plante existante avec un formulaire pré-rempli.
- Suppression d'une plante après confirmation.

**Recherche, filtrage et tri**
- Recherche textuelle par nom.
- Filtre par catégorie : Aromatique, Plante d'intérieur, Arbre fruitier, Succulente, Plante ornementale.
- Tri : nom (A→Z / Z→A), prix (croissant / décroissant), quantité (croissante / décroissante).
- Bouton de réinitialisation pour revenir à l'affichage par défaut.
- Empty state lorsque l'inventaire est vide ou qu'aucun résultat ne correspond.

## Technologies utilisées

| Couche | Technologie |
|---|---|
| Structure | HTML5 |
| Style | CSS3 |
| Logique | JavaScript (ES6+), API `fetch`, async/await |
| Données météo | [Open-Meteo](https://open-meteo.com/) (sans clé API) |
| Source de données | Fichier JSON local |
| Versioning | Git / GitHub |
| Hébergement | GitHub Pages |

Aucun framework, bibliothèque ou gestionnaire de paquets n'est utilisé.

## Architecture du projet

```text
FloraDesk/
├── assets/
│   └── imgerINtrovable/     # Image(s) de secours pour les images manquantes
├── css/
│   └── style.css            # Styles de l'application
├── js/
│   └── main.js              # Logique (état, rendu, API, événements)
├── plants.json              # Données initiales de l'inventaire
├── index.html               # Point d'entrée de l'application
├── .gitignore
└── README.md
```

<!-- Renommez `imgerINtrovable` en `fallback-images` pour plus de clarté et mettez à jour les chemins dans main.js. -->

## Installation

**Prérequis :** un navigateur récent et Git. Aucune dépendance à installer.

```bash
git clone https://github.com/Faissal-Achnit/FloraDesk.git
cd FloraDesk
```

## Lancer le projet

L'inventaire est chargé avec `fetch()` depuis `plants.json`. Les navigateurs bloquent `fetch` sur les URLs `file://` : il faut donc ouvrir le projet via un serveur local, et non en double-cliquant sur `index.html`.

Choisissez l'une des options suivantes :

```bash
# Option 1 : VS Code
# Installez l'extension "Live Server", puis cliquez sur "Go Live".

# Option 2 : Python 3
python -m http.server 8000

# Option 3 : Node.js
npx serve
```

Ouvrez ensuite `http://localhost:8000` (ou l'adresse affichée par votre outil).

## Intégration de l'API

FloraDesk utilise deux services gratuits d'[Open-Meteo](https://open-meteo.com/). Aucun ne nécessite de clé API.

| Service | Rôle | Documentation |
|---|---|---|
| Geocoding API | Convertit un nom de ville en latitude et longitude | [Docs](https://open-meteo.com/en/docs/geocoding-api) |
| Weather Forecast API | Renvoie les conditions actuelles pour ces coordonnées | [Docs](https://open-meteo.com/en/docs) |

**Déroulement**

1. L'utilisateur sélectionne ou saisit une ville.
2. Le nom de la ville est converti en coordonnées.
3. La météo actuelle est demandée pour ces coordonnées.
4. La température, la vitesse du vent et l'humidité sont affichées avec un conseil d'entretien.

<!-- VERIFY : confirmez les endpoints et paramètres exacts utilisés dans main.js, et si les précipitations sont affichées. -->

## Fonctionnement de l'application

1. **Démarrage :** `plants.json` est récupéré et stocké dans un tableau en mémoire (l'état de l'application).
2. **Rendu :** les KPIs et les cartes de plantes sont générés à partir de cet état.
3. **Interaction :** chaque action (ajout, modification, suppression, recherche, filtre, tri) met à jour l'état et rafraîchit l'interface sans rechargement de page.
4. **Météo :** le widget météo se charge indépendamment de l'inventaire : une erreur réseau sur l'un ne bloque pas l'autre.

| Action | Comportement |
|---|---|
| Ajouter | Ouvre un formulaire (modale). La plante n'est ajoutée que si toutes les validations passent. |
| Modifier | Ouvre le même formulaire pré-rempli avec les données de la plante. |
| Supprimer | Demande une confirmation, puis retire la plante. |
| Rechercher | Filtre les cartes pendant la saisie. |
| Filtrer | Limite la liste à une catégorie. |
| Trier | Réordonne la liste par nom, prix ou quantité. |
| Réinitialiser | Efface la recherche, le filtre et le tri. |

### Modèle de données d'une plante

```json
{
  "id": "plt-001",
  "name": "Menthe Verte",
  "scientificName": "Mentha spicata",
  "category": "Aromatique",
  "exposition": "Mi-ombre",
  "watering": "Fréquent",
  "quantity": 46,
  "price": 15,
  "image": "https://images.unsplash.com/photo-1515586000433-45406d8e6662?auto=format&fit=crop&w=600&q=80"
}
```

## Gestion des données

- **Source initiale :** `plants.json`, chargé une seule fois au démarrage.
- **Exécution :** toutes les modifications sont appliquées à un tableau en mémoire, qui sert de source de vérité pour l'interface.
- **KPIs :** recalculés à partir de l'état courant après chaque changement.
- **Persistance :** <!-- VERIFY -->
  les modifications sont sauvegardées dans `localStorage`, ce qui conserve l'inventaire (et la dernière ville météo choisie) après un rechargement de la page. Sans `localStorage`, les changements seraient perdus au rechargement, car le fichier JSON n'est jamais modifié.

> Le navigateur ne peut pas écrire dans `plants.json`. Ce fichier sert uniquement à initialiser les données.

## Validation et gestion des erreurs

**Validation du formulaire (expressions régulières)**

| Champ | Règle |
|---|---|
| Nom | Obligatoire, lettres, espaces et ponctuation courante |
| Catégorie | Obligatoire, choisie dans la liste |
| Exposition | Obligatoire, choisie dans la liste |
| Quantité | Obligatoire, entier positif ou nul |
| Prix unitaire (MAD) | Obligatoire, nombre positif |
| URL de l'image | Facultative, URL valide si renseignée |

<!-- VERIFY : adaptez ce tableau aux regex exactes de main.js. -->

**Gestion réseau**

- `try / catch` autour de chaque appel d'API.
- Un loader s'affiche pendant la récupération des données météo.
- Un message clair s'affiche en cas d'échec réseau ou de ville introuvable.

**États de l'interface**

- Empty state lorsque l'inventaire est vide.
- Empty state lorsqu'aucune plante ne correspond à la recherche ou au filtre.
- Image de secours lorsqu'une image de plante est absente ou ne se charge pas.

## Design responsive

La liste des plantes est une grille de cartes responsive qui s'adapte à la largeur de l'écran. L'interface est conçue pour rester utilisable sur mobile, tablette et ordinateur.

<!-- VERIFY : précisez les breakpoints ou la technique CSS réellement utilisée dans style.css (Grid / Flexbox / media queries). -->

<<<<<<< HEAD

=======
## Améliorations futures

- Connecter l'inventaire à un backend et une base de données pour un stockage partagé multi-utilisateurs.
- Export et import de l'inventaire (CSV / JSON).
- Prévisions météo des prochains jours, et non uniquement les conditions actuelles.
- Conseils d'entretien adaptés à l'arrosage et à l'exposition de chaque plante.
- Tests automatisés pour la validation et le calcul des KPIs.
- Audit d'accessibilité (navigation clavier, attributs ARIA, contrastes).
>>>>>>> faff6f0c3334ce3ad705c8508361c31d0c12e4db

## Auteur

**Faissal Achnit**
GitHub : [@Faissal-Achnit](https://github.com/Faissal-Achnit)

## Licence

<<<<<<< HEAD
Aucune licence n'est actuellement définie pour ce projet.
=======
Aucune licence n'est actuellement définie pour ce projet.
>>>>>>> faff6f0c3334ce3ad705c8508361c31d0c12e4db
