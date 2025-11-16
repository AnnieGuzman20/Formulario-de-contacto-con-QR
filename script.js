document.getElementById("btn-generar").addEventListener("click", function () {

    let nombre = document.getElementById("nombre").value.trim();
    let telefono = document.getElementById("telefono").value.trim();
    let correo = document.getElementById("email").value.trim();
    let direccion = document.getElementById("direccion").value.trim();

    if (!nombre || !telefono || !correo) {
        alert("Por favor completa Nombre, Teléfono y Correo.");
        return;
    }

    let vcard =
`BEGIN:VCARD
VERSION:3.0
FN:${nombre}
TEL;TYPE=CELL:${telefono}
EMAIL:${correo}
ADR;TYPE=HOME:;;${direccion}
END:VCARD`;

    let qrContainer = document.getElementById("qrcode");
    qrContainer.innerHTML = "";

    // Generar QR
    let qrcode = new QRCode(qrContainer, {
        text: vcard,
        width: 256,
        height: 256,
        correctLevel: QRCode.CorrectLevel.H
    });

    // 🔥 Asegurar que el botón aparezca DESPUÉS de que el QR se genere
    setTimeout(() => {
        document.getElementById("btn-nuevo").style.display = "block";
    }, 300);
});


// Botón para limpiar y crear otro contacto
document.getElementById("btn-nuevo").addEventListener("click", function () {

    document.getElementById("nombre").value = "";
    document.getElementById("telefono").value = "";
    document.getElementById("email").value = "";
    document.getElementById("direccion").value = "";
    document.getElementById("qrcode").innerHTML = "";

    // Ocultar este botón otra vez
    this.style.display = "none";
});
