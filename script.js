// 🔢 عداد وقت شراء الحلويات
function updateBuyCountdown() {
  const targetDate = new Date("2024-08-01T00:00:00").getTime();
  const now = new Date().getTime();
  const diff = targetDate - now;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  document.getElementById("buyCountdown").innerText =
    days + " يوم " + hours + " ساعة " + minutes + " دقيقة " + seconds + " ثانية ";
}
setInterval(updateBuyCountdown, 1000);

// 🔢 عداد تاريخ صنع الحلويات
function updateMadeCountdown() {
  const madeDate = new Date("2006-05-08T00:00:00").getTime();
  const now = new Date().getTime();
  const diff = now - madeDate;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  document.getElementById("madeCountdown").innerText =
    days + " يوم " + hours + " ساعة " + minutes + " دقيقة " + seconds + " ثانية ";
}
setInterval(updateMadeCountdown, 1000);

// 🎁 زر المفاجأة
function showMessage() {
  document.getElementById("surprise-message").innerText = "أنتِ أجمل من كل الحلويات 🍫💖";
}

// ❤️ قلوب متساقطة
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerText = "❤";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = (Math.random() * 3 + 2) + "s";
  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 5000);
}
setInterval(createHeart, 500);
