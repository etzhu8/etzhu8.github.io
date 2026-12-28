/* Lightbox: clicking a link to a full-size image opens it in a pop-up.
   Uses the built-in <dialog> element, which greys out the page behind it and
   closes with the Esc key. Without JavaScript the link still opens the image. */
(function () {
  var links = document.querySelectorAll('a[href$=".jpg"], a[href$=".png"]');
  if (!links.length || !window.HTMLDialogElement) return;

  var dialog = document.createElement('dialog');
  dialog.className = 'lightbox';
  dialog.setAttribute('aria-label', 'Image viewer');
  dialog.innerHTML =
    '<button type="button" class="lightbox-close" aria-label="Close image">&times;</button>' +
    '<img class="lightbox-img" alt="">' +
    '<p class="lightbox-caption"></p>';
  document.body.appendChild(dialog);

  var img = dialog.querySelector('.lightbox-img');
  var caption = dialog.querySelector('.lightbox-caption');

  links.forEach(function (link) {
    var thumb = link.querySelector('img');
    if (!thumb) return;
    link.addEventListener('click', function (e) {
      e.preventDefault();
      img.src = link.getAttribute('href');
      img.alt = thumb.alt;
      var fig = link.closest('figure');
      var cap = fig && fig.querySelector('figcaption');
      caption.textContent = cap ? cap.textContent.replace(/\s*Select the (image|map) to view it at full size\.?/, '') : '';
      dialog.showModal();
    });
  });

  dialog.querySelector('.lightbox-close').addEventListener('click', function () { dialog.close(); });
  // Clicking the grey area outside the picture also closes it.
  dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', function () { img.removeAttribute('src'); });
})();
