// Market Penceresini Açar
function openMarket() {
    document.getElementById("market-modal").style.display = "block";
}

// Market Penceresini Kapatır
function closeMarket() {
    document.getElementById("market-modal").style.display = "none";
}

// Pencere dışına tıklandığında kapanmasını sağlar
window.onclick = function(event) {
    let modal = document.getElementById("market-modal");
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

// Oyuncu sayısını simüle eder
setInterval(() => {
    const countElement = document.getElementById('player-count');
    if(countElement) {
        let currentCount = parseInt(countElement.innerText);
        let change = Math.floor(Math.random() * 5) - 2;
        countElement.innerText = currentCount + change;
    }
}, 3000);