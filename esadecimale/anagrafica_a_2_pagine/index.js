function stampaDati() {
    let vettore = [];

    vettore[0] = document.getElementById("nome").value;
    vettore[1] = document.getElementById("cognome").value;
    vettore[2] = document.getElementById("eta").value;

    let radios = document.getElementsByName("sesso");

    for (let i = 0; i < radios.length; i++) {
        if (radios[i].checked) {
            vettore[3] = radios[i].value;
        }
    }

    vettore[4] = document.getElementById("indirizzo").value;
    vettore[5] = document.getElementById("citta").value;
    vettore[6] = document.getElementById("prov").value;

    let checkboxes = document.getElementsByName("sport");
    let sport = "";

    for (let i = 0; i < checkboxes.length; i++) {
        if (checkboxes[i].checked) {
            sport = sport + checkboxes[i].value + " ";
        }
    }

    vettore[7] = sport;
    vettore[8] = document.getElementById("commenti").value;

    localStorage.setItem("dati", vettore.join("|"));
    window.location.href = "risultato.html";
}