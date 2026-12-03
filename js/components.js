const footerHtml = `
    <footer class="site-footer">
        <div class="footer-bottom">
            <p>Email: <a href="mailto:contact@kertara.app">contact@kertara.app</a> | GitHub: <a href="https://github.com/kertara">github.com/kertara</a></p>
            <p>&copy; 2026 Kertara Community. All rights reserved.</p>
        </div>
    </footer>
`;

document.addEventListener("DOMContentLoaded", function () {
    const footerPlaceholder = document.getElementById("footer-placeholder");
    if (footerPlaceholder) footerPlaceholder.outerHTML = footerHtml;
});
