// ============================================
// SMARTCALC - DIGITALER KOSTENRECHNER
// Klasse: TGTM-2 | Fach: Informatik
// ============================================

console.log("🚀 SmartCalc wird geladen...");

// Warten bis die Seite komplett geladen ist
window.addEventListener('load', function() {
    console.log("✅ Seite geladen - SmartCalc bereit!");
    starteSmartCalc();
});

function starteSmartCalc() {
    // ========================================
    // DOM-Elemente holen
    // ========================================
    const materialInput = document.getElementById('material');
    const arbeitsstundenInput = document.getElementById('arbeitsstunden');
    const stundensatzInput = document.getElementById('stundensatz');
    const margeInput = document.getElementById('marge');
    const energiekostenInput = document.getElementById('energiekosten');
    const maschinenstundenInput = document.getElementById('maschinenstunden');
    
    const berechnenBtn = document.getElementById('berechnenBtn');
    const resetBtn = document.getElementById('resetBtn');
    
    const herstellkostenEl = document.getElementById('herstellkosten');
    const gewinnanteilEl = document.getElementById('gewinnanteil');
    const nettopreisEl = document.getElementById('nettopreis');
    const bruttopreisEl = document.getElementById('bruttopreis');
    const resultBox = document.getElementById('result');

    // ========================================
    // Event Listener
    // ========================================
    berechnenBtn.addEventListener('click', berechnePreis);
    resetBtn.addEventListener('click', setzeZurueck);
    
    // Enter-Taste zum Berechnen
    document.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            berechnePreis();
        }
    });

    // ========================================
    // Hauptfunktion: Preis berechnen
    // ========================================
    function berechnePreis() {
        console.log("📊 Berechnung gestartet...");
        
        // Werte auslesen (mit Fehlerabsicherung)
        const material = parseFloat(materialInput.value) || 0;
        const arbeitsstunden = parseFloat(arbeitsstundenInput.value) || 0;
        const stundensatz = parseFloat(stundensatzInput.value) || 0;
        const marge = parseFloat(margeInput.value) || 0;
        const energiekosten = parseFloat(energiekostenInput.value) || 0;
        const maschinenstunden = parseFloat(maschinenstundenInput.value) || 0;

        // Validierung
        if (material < 0 || arbeitsstunden < 0 || stundensatz < 0 || 
            marge < 0 || energiekosten < 0 || maschinenstunden < 0) {
            alert('❌ Bitte nur positive Zahlen eingeben!');
            return;
        }

        // Berechnungen
        const arbeitskosten = arbeitsstunden * stundensatz;
        const gesamteEnergiekosten = energiekosten * maschinenstunden;
        
        // Herstellkosten
        const herstellkosten = material + arbeitskosten + gesamteEnergiekosten;
        
        // Gewinnmarge
        const gewinnanteil = herstellkosten * (marge / 100);
        
        // Nettopreis
        const nettopreis = herstellkosten + gewinnanteil;
        
        // Bruttopreis (19% MwSt)
        const bruttopreis = nettopreis * 1.19;

        // Ergebnisse anzeigen (mit 2 Dezimalstellen)
        herstellkostenEl.textContent = formatEuro(herstellkosten);
        gewinnanteilEl.textContent = formatEuro(gewinnanteil);
        nettopreisEl.textContent = formatEuro(nettopreis);
        bruttopreisEl.textContent = formatEuro(bruttopreis);

        // Animation
        resultBox.style.animation = 'pulse 0.5s ease';
        setTimeout(() => {
            resultBox.style.animation = '';
        }, 500);

        // Erfolgsmeldung in Konsole
        console.log('✅ Berechnung erfolgreich:', {
            herstellkosten: formatEuro(herstellkosten),
            bruttopreis: formatEuro(bruttopreis)
        });
    }

    // ========================================
    // Reset-Funktion
    // ========================================
    function setzeZurueck() {
        console.log("🔄 Formular wird zurückgesetzt...");
        
        // Eingabefelder leeren (außer Standardwerte)
        materialInput.value = '';
        arbeitsstundenInput.value = '';
        stundensatzInput.value = '25.00';
        margeInput.value = '20';
        energiekostenInput.value = '';
        maschinenstundenInput.value = '';

        // Ergebnisse zurücksetzen
        herstellkostenEl.textContent = formatEuro(0);
        gewinnanteilEl.textContent = formatEuro(0);
        nettopreisEl.textContent = formatEuro(0);
        bruttopreisEl.textContent = formatEuro(0);

        console.log("✅ Formular zurückgesetzt");
    }

    // ========================================
    // Hilfsfunktion: Euro-Formatierung
    // ========================================
    function formatEuro(betrag) {
        return betrag.toFixed(2) + ' €';
    }

    // ========================================
    // Initialisierung
    // ========================================
    console.log("✨ SmartCalc ist bereit für Eingaben!");
    
    // Beispiel-Datensatz für schnellen Test (optional)
    console.log('💡 Tipp: Material=50, Stunden=4, Satz=25€, Marge=20%');
}