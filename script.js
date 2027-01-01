
function openWish() {

    const wish = document.getElementById("wishBox");
    const button = document.getElementById("wishButton");

    if (wish.style.display === "block") {

        wish.style.display = "none";

        button.innerHTML = "Pencet sini sayangg 💌 tapi pencet lagu dulu hihi";

    } else {

        wish.style.display = "block";

        button.innerHTML = "Tutup Ucapan ♡";

    }

}
