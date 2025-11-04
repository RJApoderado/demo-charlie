async function loadHTML(id, file) {
  const container = document.getElementById(id);
  if (container) {
    const response = await fetch(file);
    const html = await response.text();
    container.innerHTML = html;
  }
}

loadHTML("header-placeholder", "header.html");
loadHTML("footer-placeholder", "footer.html");
