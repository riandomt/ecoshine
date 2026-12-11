const contactForm = document.getElementById('contact-form');

if (contactForm) {
    const tarifs = {
        citadine: { exterieur: 39, interieur: 59, complet: 89, nom: 'Citadine' },
        berline:  { exterieur: 49, interieur: 69, complet: 109, nom: 'Berline / Break' },
        suv:      { exterieur: 59, interieur: 79, complet: 129, nom: 'SUV / 4x4 / Monospace' }
    };

    const formules = {
        exterieur: 'Nettoyage extérieur',
        interieur: 'Nettoyage intérieur',
        complet: 'Nettoyage complet'
    };

    const etats = {
        bon:         { nom: 'Bon état', prix: 0 },
        sale:        { nom: 'Salissures marquées', prix: 15 },
        'tres-sale': { nom: 'Très encrassé', prix: 30 }
    };

    const optionsPrix = {
        'anti-odeurs': { nom: 'Anti-odeurs', prix: 15 },
        cuirs:         { nom: 'Soin cuirs', prix: 20 }
    };

    const vehicule = document.getElementById('vehicule');
    const formule = document.getElementById('formule');
    const etat = document.getElementById('etat');
    const checkboxes = contactForm.querySelectorAll('input[name="options"]');
    const totalEl = document.getElementById('sim-total');
    const summaryEl = document.getElementById('sim-summary');

    function updateTarif() {
        const v = tarifs[vehicule.value] || tarifs.citadine;
        const f = formule.value in formules ? formule.value : 'exterieur';
        const e = etats[etat.value] || etats.bon;

        let total = v[f] + e.prix;
        const opts = [];

        checkboxes.forEach((cb) => {
            if (cb.checked && optionsPrix[cb.value]) {
                total += optionsPrix[cb.value].prix;
                opts.push(optionsPrix[cb.value].nom);
            }
        });

        totalEl.textContent = `${total} €`;
        summaryEl.textContent = `${formules[f]} • ${v.nom} • ${e.nom}` + (opts.length ? ` • ${opts.join(', ')}` : '');
    }

    contactForm.addEventListener('input', updateTarif);
    contactForm.addEventListener('change', updateTarif);

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        updateTarif();
        alert(`Demande envoyée (${totalEl.textContent}).`);
    });

    updateTarif();
}
