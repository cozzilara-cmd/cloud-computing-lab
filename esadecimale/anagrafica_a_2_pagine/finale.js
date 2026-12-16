let dati = localStorage.getItem("dati");

if (dati != null) {

    let vettore = dati.split("|");
    let riga = "";

    for (let i = 0; i < vettore.length; i++) {
        riga = riga + "<td>" + vettore[i] + "</td>";
    }

    document.getElementById("riga").innerHTML = riga;
}