// WhatsApp নম্বরটি আন্তর্জাতিক ফরম্যাটে লিখুন: দেশের কোডসহ, + চিহ্ন ছাড়া।
 // উদাহরণ: বাংলাদেশের নম্বর হলে 8801976858629
const WHATSAPP_NUMBER = "8801976858629";

function openWhatsApp(productName) {
  if (WHATSAPP_NUMBER === "8801976858629") {
    alert("WhatsApp অর্ডার চালু করতে script.js ফাইলে আপনার WhatsApp নম্বর বসাতে হবে।");
    return;
  }
  const message = `আসসালামু আলাইকুম, Madani Foods থেকে ${productName} অর্ডার করতে চাই। বিস্তারিত জানাবেন।`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
}
document.querySelectorAll("[data-product]").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    openWhatsApp(link.dataset.product);
  });
});
document.querySelector("#whatsapp-order").addEventListener("click", event => {
  event.preventDefault();
  openWhatsApp("পণ্য");
});
document.querySelector(".menu-btn").addEventListener("click", () => {
  document.querySelector("#nav").classList.toggle("open");
});
document.querySelectorAll("#nav a").forEach(link => link.addEventListener("click", () => {
  document.querySelector("#nav").classList.remove("open");
}));
document.querySelector("#year").textContent = new Date().getFullYear();
