/* =====================================================================
   KONFIGURATION DER KASSE
   =====================================================================
   Diese Datei liegt im selben Ordner wie index.html.
   Hier werden Anlass, Produkte, Preise, Pfand und Passwort festgelegt.
   Nach dem Speichern die Seite im Browser neu laden.

   Preise in Euro mit Punkt schreiben, z. B. 3.50
   ===================================================================== */
window.KASSE_KONFIG = {

  /* Name des Vereins, wird oben im Kopf der Seite angezeigt */
  verein: 'Jugendfeuerwehr Leutkirch',

  /* ---------------------------------------------------------------
     ANLASS AUSWÄHLEN
     Eintragen, welcher der unten definierten Anlässe aktiv ist.
     Möglich sind die Namen aus dem Block "anlaesse":
       'weihnachtsmarkt'  oder  'jubilaeum'
     --------------------------------------------------------------- */
  aktiverAnlass: 'weihnachtsmarkt',

  /* Schnellauswahl (Getränke / Speisen / Pfandrückgabe) oben anzeigen?
     true = anzeigen, false = ausblenden.
     Lässt sich pro Gerät auch im Admin-Bereich unter "Kategorien" umschalten. */
  schnellauswahl: true,

  /* ---------------------------------------------------------------
     ADMIN-PASSWORT
     Steht nicht im Klartext hier, nur als Hash.
     Aktuelles Passwort: 1121  (bitte ändern!)
     Neuen Hash erzeugen: Admin-Bereich > Kasse > "Passwort ändern",
     die angezeigte Zeile unten bei adminHash einsetzen.
     --------------------------------------------------------------- */
  adminSalt: 'jf-leutkirch',
  adminHash: 'd58cc63c686d1c9ab24f20ebe3ceae38ec19580ad5201072a93a5181b335e760',

  /* ---------------------------------------------------------------
     ANLÄSSE
     Jeder Anlass hat einen Anzeigenamen (erscheint im Kopf der Seite),
     eine Version, Kategorien, Pfandarten und Produkte.

     version: nach jeder Änderung an Produkten/Preisen eines Anlasses um 1
              erhöhen. Geräte, auf denen Preise lokal im Admin-Bereich
              geändert wurden, übernehmen dann die neuen Standardwerte.

     Einen neuen Anlass anlegen: einen bestehenden Block kopieren, den
     Namen davor ändern (nur Kleinbuchstaben, Zahlen, Bindestrich) und
     oben bei aktiverAnlass eintragen.
     --------------------------------------------------------------- */
  anlaesse: {

    weihnachtsmarkt: {
      name: 'Weihnachtsmarkt',
      version: 1,

      /* Kategorien in der Reihenfolge der Anzeige */
      kategorien: ['Getränke', 'Speisen'],

      /* Pfandarten:  [Name, Betrag in €] */
      pfand: [
        ['Tasse / Flasche',   3.00],
      ],

      /* Produkte:  [Name, Preis in €, Kategorie, Pfand ('' = kein Pfand), Icon]
         Kategorie und Pfand müssen genauso geschrieben sein wie oben. */
      produkte: [
        ['Glühwein',          4.00, 'Getränke', 'Tasse / Flasche',   '🍷'],
        ['Teepunsch',         3.00, 'Getränke', 'Tasse / Flasche',   '☕'],
        ['Bier',              3.50, 'Getränke', 'Tasse / Flasche',   '🍺'],
        ['Crêpe Zimt-Zucker', 3.50, 'Speisen',  '',        '🥞'],
        ['Crêpe Nutella',     4.00, 'Speisen',  '',        '🥞'],
        ['Crêpe Speck-Käse',  4.50, 'Speisen',  '',        '🥞']
      ]
    },

    /* Beispiel für einen zweiten Anlass: Preise und Produkte anpassen */
    jubilaeum: {
      name: 'Jubiläum',
      version: 1,

      kategorien: ['Essen', 'Getränke'],

      pfand: [
        ['Becher', 1.00]
      ],

      produkte: [
        ['Bratwurst',      3.50, 'Essen',    '',       '🌭'],
        ['Currywurst',     4.00, 'Essen',    '',       '🌭'],
        ['Pommes',         3.00, 'Essen',    '',       '🍟'],
        ['Bier',           3.50, 'Getränke', 'Becher', '🍺'],
        ['Radler',         3.50, 'Getränke', 'Becher', '🍺'],
        ['Apfelschorle',   2.50, 'Getränke', 'Becher', '🥤'],
        ['Wasser',         2.00, 'Getränke', 'Becher', '💧']
      ]
    }

  }
};
