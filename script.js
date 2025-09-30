    // Open Modal
 function openModal(img) {
  let modal = document.getElementById("imageModal");
  let modalImg = document.getElementById("modalImage");
  let caption = document.getElementById("caption");

  modal.style.display = "block";
  modalImg.src = img.src;
  caption.innerHTML = img.alt;
 }

 // Close Modal
 function closeModal() {
  document.getElementById("imageModal").style.display = "none";
 }
