# Exemples illustratifs pour un cours sur CSS

## 1. Introduction aux sélecteurs CSS

Voici un exemple illustrant les différents types de sélecteurs mentionnés dans votre document :

```html
<!DOCTYPE html>
<html>
  <head>
    <title>Démonstration des sélecteurs CSS</title>
    <style>
      /* Sélecteur universel */
      * {
        font-family: Arial, sans-serif;
      }

      /* Sélecteur de type */
      h1,
      h2,
      h3 {
        color: #3498db;
      }

      /* Sélecteur de classe */
      .note {
        background-color: #fffacd;
        padding: 10px;
        border-left: 3px solid #ffd700;
      }

      /* Sélecteur d'identifiant */
      #introduction {
        font-weight: bold;
        font-size: 1.2em;
      }

      /* Sélecteur d'enfant */
      li > a {
        color: #e74c3c;
        text-decoration: none;
      }

      /* Sélecteur de descendants */
      .container p {
        line-height: 1.5;
      }

      /* Sélecteur de frères directs */
      h2 + p {
        font-style: italic;
      }

      /* Sélecteur de frères */
      h2 ~ p {
        margin-left: 20px;
      }

      /* Sélecteurs d'attributs */
      a[href^="https"] {
        color: green;
      }

      a[href$=".pdf"] {
        color: red;
      }

      a[href*="example"] {
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <h1>Démonstration des sélecteurs CSS</h1>

    <div id="introduction" class="note">
      Ce document démontre les différents types de sélecteurs CSS.
    </div>

    <h2>Liens et Navigation</h2>
    <p>Voici quelques liens pour démontrer les sélecteurs.</p>

    <div class="container">
      <ul>
        <li><a href="https://example.com">Lien HTTPS</a></li>
        <li><a href="http://example.org">Lien HTTP</a></li>
        <li><a href="document.pdf">Lien PDF</a></li>
        <li><a href="page-example.html">Page exemple</a></li>
      </ul>
      <p>Ce paragraphe est dans un conteneur.</p>
    </div>

    <p>Ce paragraphe suit un div, pas un h2.</p>
    <h2>Section Suivante</h2>
    <p>Ce paragraphe suit directement un h2 (frère direct).</p>
    <p>Ce paragraphe est aussi un frère de h2, mais pas direct.</p>
  </body>
</html>
```

## 2. Exemple pour démontrer les couleurs en CSS

Voici un exemple qui illustre les différentes façons de spécifier des couleurs en CSS (RGB, Hexadécimal, HSL et RGBA avec transparence) :

```html
<!DOCTYPE html>
<html>
  <head>
    <title>Démonstration des couleurs en CSS</title>
    <style>
      .container {
        display: flex;
        flex-wrap: wrap;
        gap: 20px;
        margin-bottom: 30px;
      }

      .box {
        width: 150px;
        height: 150px;
        display: flex;
        justify-content: center;
        align-items: center;
        color: white;
        font-weight: bold;
        text-align: center;
        border-radius: 8px;
      }

      /* Couleurs RGB */
      .rgb-1 {
        background-color: rgb(255, 0, 0);
      }
      .rgb-2 {
        background-color: rgb(0, 255, 0);
      }
      .rgb-3 {
        background-color: rgb(0, 0, 255);
      }
      .rgb-4 {
        background-color: rgb(255, 255, 0);
      }

      /* Couleurs Hexadécimales */
      .hex-1 {
        background-color: #ff5733;
      }
      .hex-2 {
        background-color: #33ff57;
      }
      .hex-3 {
        background-color: #3357ff;
      }
      .hex-4 {
        background-color: #f3ff33;
      }

      /* Couleurs HSL */
      .hsl-1 {
        background-color: hsl(0, 100%, 50%);
      }
      .hsl-2 {
        background-color: hsl(120, 100%, 50%);
      }
      .hsl-3 {
        background-color: hsl(240, 100%, 50%);
      }
      .hsl-4 {
        background-color: hsl(60, 100%, 50%);
      }

      /* Transparence */
      .background {
        position: relative;
        background: linear-gradient(to right, #ff7e5f, #feb47b);
        padding: 20px;
        border-radius: 8px;
      }

      .opacity-1 {
        background-color: black;
        opacity: 1;
      }

      .opacity-2 {
        background-color: black;
        opacity: 0.75;
      }

      .opacity-3 {
        background-color: black;
        opacity: 0.5;
      }

      .opacity-4 {
        background-color: black;
        opacity: 0.25;
      }

      .rgba-1 {
        background-color: rgba(0, 0, 0, 1);
      }
      .rgba-2 {
        background-color: rgba(0, 0, 0, 0.75);
      }
      .rgba-3 {
        background-color: rgba(0, 0, 0, 0.5);
      }
      .rgba-4 {
        background-color: rgba(0, 0, 0, 0.25);
      }
    </style>
  </head>
  <body>
    <h1>Démonstration des couleurs en CSS</h1>

    <h2>Couleurs RGB</h2>
    <div class="container">
      <div class="box rgb-1">RGB<br />(255, 0, 0)</div>
      <div class="box rgb-2">RGB<br />(0, 255, 0)</div>
      <div class="box rgb-3">RGB<br />(0, 0, 255)</div>
      <div class="box rgb-4">RGB<br />(255, 255, 0)</div>
    </div>

    <h2>Couleurs Hexadécimales</h2>
    <div class="container">
      <div class="box hex-1">HEX<br />#FF5733</div>
      <div class="box hex-2">HEX<br />#33FF57</div>
      <div class="box hex-3">HEX<br />#3357FF</div>
      <div class="box hex-4">HEX<br />#F3FF33</div>
    </div>

    <h2>Couleurs HSL</h2>
    <div class="container">
      <div class="box hsl-1">HSL<br />(0, 100%, 50%)</div>
      <div class="box hsl-2">HSL<br />(120, 100%, 50%)</div>
      <div class="box hsl-3">HSL<br />(240, 100%, 50%)</div>
      <div class="box hsl-4">HSL<br />(60, 100%, 50%)</div>
    </div>

    <h2>Transparence avec Opacity</h2>
    <div class="background">
      <div class="container">
        <div class="box opacity-1">Opacity: 1</div>
        <div class="box opacity-2">Opacity: 0.75</div>
        <div class="box opacity-3">Opacity: 0.5</div>
        <div class="box opacity-4">Opacity: 0.25</div>
      </div>
    </div>

    <h2>Transparence avec RGBA</h2>
    <div class="background">
      <div class="container">
        <div class="box rgba-1">RGBA<br />(0,0,0,1)</div>
        <div class="box rgba-2">RGBA<br />(0,0,0,0.75)</div>
        <div class="box rgba-3">RGBA<br />(0,0,0,0.5)</div>
        <div class="box rgba-4">RGBA<br />(0,0,0,0.25)</div>
      </div>
    </div>
  </body>
</html>
```

## 3. Exemple pour le modèle de boîte (Box Model)

Voici un exemple qui illustre le modèle de boîte CSS avec les border, margin et padding :

```html
<!DOCTYPE html>
<html>
  <head>
    <title>Démonstration du modèle de boîte CSS</title>
    <style>
      body {
        font-family: Arial, sans-serif;
        line-height: 1.6;
      }

      .container {
        display: flex;
        justify-content: space-around;
        flex-wrap: wrap;
        margin: 30px 0;
      }

      .box {
        width: 200px;
        background-color: #f0f0f0;
        text-align: center;
        margin-bottom: 20px;
      }

      .box-content {
        padding: 20px;
        background-color: #3498db;
        color: white;
      }

      .box-1 {
        /* Pas de border, margin ou padding supplémentaire */
      }

      .box-2 {
        /* Ajout d'une bordure */
        border: 5px solid #e74c3c;
      }

      .box-3 {
        /* Ajout d'une bordure et d'un padding */
        border: 5px solid #e74c3c;
        padding: 20px;
      }

      .box-4 {
        /* Ajout d'une bordure, d'un padding et d'une marge */
        border: 5px solid #e74c3c;
        padding: 20px;
        margin: 20px;
      }

      /* Styles pour les dimensions */
      .dimension {
        font-size: 12px;
        color: #333;
        margin-top: 10px;
      }

      /* Options de bordure */
      .border-options {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-around;
      }

      .border-box {
        width: 150px;
        height: 150px;
        margin: 15px;
        background-color: #f1c40f;
        display: flex;
        justify-content: center;
        align-items: center;
        text-align: center;
      }

      .solid {
        border: 5px solid #3498db;
      }
      .dotted {
        border: 5px dotted #3498db;
      }
      .dashed {
        border: 5px dashed #3498db;
      }
      .double {
        border: 5px double #3498db;
      }
      .groove {
        border: 5px groove #3498db;
      }
      .ridge {
        border: 5px ridge #3498db;
      }
      .inset {
        border: 5px inset #3498db;
      }
      .outset {
        border: 5px outset #3498db;
      }
    </style>
  </head>
  <body>
    <h1>Démonstration du modèle de boîte CSS (Box Model)</h1>

    <div class="container">
      <div>
        <div class="box box-1">
          <div class="box-content">Contenu seulement</div>
        </div>
        <div class="dimension">Largeur: 200px</div>
      </div>

      <div>
        <div class="box box-2">
          <div class="box-content">Contenu + Bordure</div>
        </div>
        <div class="dimension">
          Largeur totale: 210px<br />(200px contenu + 5px bordure de chaque
          côté)
        </div>
      </div>

      <div>
        <div class="box box-3">
          <div class="box-content">Contenu + Bordure + Padding</div>
        </div>
        <div class="dimension">
          Largeur totale: 250px<br />(200px contenu + 5px bordure de chaque côté
          + 20px padding de chaque côté)
        </div>
      </div>

      <div>
        <div class="box box-4">
          <div class="box-content">Contenu + Bordure + Padding + Marge</div>
        </div>
        <div class="dimension">
          Largeur totale: 290px<br />(200px contenu + 5px bordure de chaque côté
          + 20px padding de chaque côté + 20px marge de chaque côté)
        </div>
      </div>
    </div>

    <h2>Types de bordures</h2>
    <div class="border-options">
      <div>
        <div class="border-box solid">solid</div>
      </div>
      <div>
        <div class="border-box dotted">dotted</div>
      </div>
      <div>
        <div class="border-box dashed">dashed</div>
      </div>
      <div>
        <div class="border-box double">double</div>
      </div>
      <div>
        <div class="border-box groove">groove</div>
      </div>
      <div>
        <div class="border-box ridge">ridge</div>
      </div>
      <div>
        <div class="border-box inset">inset</div>
      </div>
      <div>
        <div class="border-box outset">outset</div>
      </div>
    </div>
  </body>
</html>
```

## 4. Exemple pour illustrer le positionnement CSS

Voici un exemple qui illustre les différentes méthodes de positionnement en CSS :

```html
<!DOCTYPE html>
<html>
  <head>
    <title>Démonstration du positionnement CSS</title>
    <style>
      body {
        font-family: Arial, sans-serif;
        line-height: 1.6;
        margin: 0;
        padding: 20px;
      }

      .container {
        margin: 40px 0;
        border: 2px dashed #ccc;
        padding: 15px;
        position: relative;
        height: 300px;
        overflow: auto;
        margin-bottom: 120px;
      }

      .box {
        width: 100px;
        height: 100px;
        background-color: #3498db;
        color: white;
        text-align: center;
        display: flex;
        justify-content: center;
        align-items: center;
        font-weight: bold;
      }

      /* Position statique (par défaut) */
      .static {
        position: static;
        background-color: #e74c3c;
      }

      /* Position relative */
      .relative {
        position: relative;
        top: 20px;
        left: 50px;
        background-color: #2ecc71;
      }

      /* Position absolue */
      .absolute {
        position: absolute;
        top: 150px;
        right: 50px;
        background-color: #f39c12;
      }

      /* Position fixe */
      .fixed {
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: #9b59b6;
        z-index: 100;
      }

      /* Flottants */
      .float-example {
        overflow: auto; /* Clear float */
        border: 2px dashed #ccc;
        padding: 15px;
        margin: 40px 0;
      }

      .float-left {
        float: left;
        margin-right: 15px;
        background-color: #1abc9c;
      }

      .float-right {
        float: right;
        margin-left: 15px;
        background-color: #34495e;
      }

      .clear {
        clear: both;
        padding: 10px;
        background-color: #ecf0f1;
        margin-top: 10px;
      }
    </style>
  </head>
  <body>
    <h1>Démonstration du positionnement CSS</h1>

    <h2>Position statique (par défaut)</h2>
    <div class="container">
      <div class="box static">Static</div>
      <p>
        La position statique est la position par défaut. Les éléments
        apparaissent dans l'ordre normal du document.
      </p>
    </div>

    <h2>Position relative</h2>
    <div class="container">
      <div class="box relative">Relative</div>
      <p>
        La position relative déplace l'élément par rapport à sa position
        normale. L'espace original est préservé.
      </p>
    </div>

    <h2>Position absolue</h2>
    <div class="container">
      <div class="box absolute">Absolue</div>
      <p>
        La position absolue positionne l'élément par rapport à l'ancêtre
        positionné le plus proche (ou par rapport au document).
      </p>
    </div>

    <h2>Position fixe</h2>
    <div class="container">
      <div class="box fixed">Fixe</div>
      <p>
        La position fixe positionne l'élément par rapport à la fenêtre du
        navigateur. L'élément reste à la même place, même lors du défilement.
      </p>
    </div>

    <h2>Flottants (float) et Clear</h2>
    <div class="float-example">
      <div class="box float-left">Float Left</div>
      <p>
        Cet exemple montre un élément flottant à gauche. Le texte s'écoule
        autour de l'élément flottant. Les éléments flottants sont retirés du
        flux normal du document et peuvent être poussés à gauche ou à droite.
      </p>
      <p>
        Pour voir l'effet du flottant, vous pouvez ajouter plus de texte.
        Remarquez comment le texte s'écoule autour de l'élément flottant, créant
        un effet de mise en page magazine.
      </p>

      <div class="box float-right">Float Right</div>
      <p>
        Cet exemple montre un élément flottant à droite. Le même principe
        s'applique, mais l'élément est poussé vers le côté droit du conteneur
        parent. Les flottants sont couramment utilisés pour les mises en page
        multi-colonnes et pour positionner des images avec du texte qui s'écoule
        autour.
      </p>

      <div class="clear">
        Clear Both: Cet élément utilise "clear: both", ce qui signifie qu'il
        apparaîtra sous les éléments flottants, plutôt que de les entourer.
        C'est une technique courante pour éviter les problèmes de mise en page
        causés par les flottants.
      </div>
    </div>
  </body>
</html>
```

## 5. Exemple pour illustrer les unités CSS

Voici un exemple qui démontre les différentes unités CSS (px, em, %, rem, vh/vw) :

```html
<!DOCTYPE html>
<html>
  <head>
    <title>Démonstration des unités CSS</title>
    <style>
      html {
        font-size: 16px; /* Taille de base pour les unités rem */
      }

      body {
        font-family: Arial, sans-serif;
        line-height: 1.6;
        margin: 0;
        padding: 20px;
      }

      .container {
        margin: 40px 0;
        border: 2px dashed #ccc;
        padding: 15px;
      }

      /* Utilisation des unités fixes (px) */
      .pixels {
        font-size: 24px;
        width: 200px;
        height: 100px;
        background-color: #3498db;
        color: white;
        padding: 10px;
        margin-bottom: 20px;
      }

      /* Utilisation des ems (relatif à la taille de police de l'élément parent) */
      .parent-em {
        font-size: 20px; /* Base pour le calcul des ems des enfants */
        background-color: #f0f0f0;
        padding: 10px;
        margin-bottom: 20px;
      }

      .em-child-1 {
        font-size: 1em; /* 1 × 20px = 20px */
        background-color: #2ecc71;
        color: white;
        padding: 0.5em; /* 0.5 × 20px = 10px */
        margin-bottom: 0.5em;
      }

      .em-child-2 {
        font-size: 1.5em; /* 1.5 × 20px = 30px */
        background-color: #e74c3c;
        color: white;
        padding: 0.5em; /* 0.5 × 30px = 15px */
      }

      /* Utilisation des rems (relatif à la taille de police de l'élément racine) */
      .rem-example {
        font-size: 1rem; /* 1 × 16px = 16px */
        background-color: #9b59b6;
        color: white;
        padding: 1rem; /* 1 × 16px = 16px */
        margin-bottom: 20px;
      }

      .rem-large {
        font-size: 2rem; /* 2 × 16px = 32px */
        background-color: #34495e;
        color: white;
        padding: 0.5rem; /* 0.5 × 16px = 8px */
      }

      /* Utilisation des pourcentages */
      .percent-parent {
        width: 100%;
        background-color: #f0f0f0;
        padding: 10px;
        box-sizing: border-box;
        margin-bottom: 20px;
      }

      .percent-50 {
        width: 50%;
        background-color: #f39c12;
        color: white;
        padding: 10px;
        box-sizing: border-box;
      }

      .percent-25 {
        width: 25%;
        background-color: #16a085;
        color: white;
        padding: 10px;
        box-sizing: border-box;
      }

      /* Utilisation des unités viewport (vh, vw) */
      .viewport {
        background-color: #1abc9c;
        color: white;
        padding: 10px;
        margin-bottom: 20px;
        box-sizing: border-box;
      }

      .vh-50 {
        height: 50vh; /* 50% de la hauteur de la fenêtre */
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .vw-75 {
        width: 75vw; /* 75% de la largeur de la fenêtre */
      }
    </style>
  </head>
  <body>
    <h1>Démonstration des unités CSS</h1>

    <h2>Pixels (px) - Unité fixe</h2>
    <div class="container">
      <div class="pixels">
        Cette boîte utilise des pixels (taille de police: 24px, largeur: 200px)
      </div>
      <p>
        Les pixels sont une unité fixe qui reste constante quelle que soit la
        taille de l'écran ou les préférences de l'utilisateur.
      </p>
    </div>

    <h2>Em - Relative à la taille de police de l'élément parent</h2>
    <div class="container">
      <div class="parent-em">
        Élément parent (font-size: 20px)
        <div class="em-child-1">
          Enfant 1 (font-size: 1em = 20px, padding: 0.5em = 10px)
        </div>
        <div class="em-child-2">
          Enfant 2 (font-size: 1.5em = 30px, padding: 0.5em = 15px)
        </div>
      </div>
      <p>
        Les em sont relatifs à la taille de la police de l'élément parent. Cela
        peut créer un effet "multiplicateur" lorsqu'ils sont imbriqués.
      </p>
    </div>

    <h2>Rem - Relative à la taille de police de l'élément racine (html)</h2>
    <div class="container">
      <div class="rem-example">
        Texte en 1rem (1 × 16px = 16px)
        <div class="rem-large">Texte en 2rem (2 × 16px = 32px)</div>
      </div>
      <p>
        Les rem sont toujours relatifs à la taille de police de l'élément racine
        (html), ce qui évite l'effet multiplicateur des em.
      </p>
    </div>

    <h2>Pourcentages (%) - Relatifs à l'élément parent</h2>
    <div class="container">
      <div class="percent-parent">
        Élément parent (width: 100%)
        <div class="percent-50">Largeur 50% du parent</div>
        <div class="percent-25">Largeur 25% du parent</div>
      </div>
      <p>Les pourcentages sont relatifs aux dimensions de l'élément parent.</p>
    </div>

    <h2>Unités Viewport (vh, vw) - Relatives à la taille de la fenêtre</h2>
    <div class="container">
      <div class="viewport vh-50 vw-75">
        Cette boîte utilise 50vh de hauteur et 75vw de largeur
      </div>
      <p>
        Les unités vh et vw sont relatives à la taille de la fenêtre du
        navigateur (viewport). 1vh = 1% de la hauteur du viewport, 1vw = 1% de
        la largeur du viewport.
      </p>
    </div>
  </body>
</html>
```
