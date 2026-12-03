function initProjectSearch() {
    const searchInput = document.getElementById("project-search");
    const projectItems = document.querySelectorAll(".project-item");
    const emptyNotice = document.getElementById("search-empty");

    if (!searchInput || projectItems.length === 0) return;

    searchInput.addEventListener("input", function (e) {
        const query = e.target.value.trim().toLowerCase();
        let visibleCount = 0;

        projectItems.forEach((item) => {
            const title = item.querySelector(".project-title").textContent.toLowerCase();
            const desc = item.querySelector(".project-desc").textContent.toLowerCase();
            const match = title.includes(query) || desc.includes(query);
            item.style.display = match ? "" : "none";
            if (match) visibleCount += 1;
        });

        if (emptyNotice) {
            emptyNotice.classList.toggle("visible", visibleCount === 0);
        }
    });
}

function initLightbox() {
    const galleryImgs = document.querySelectorAll(".gallery-img");
    const lightbox = document.getElementById("lightbox");
    const lightboxContent = document.getElementById("lightbox-content");

    if (galleryImgs.length === 0 || !lightbox || !lightboxContent) return;

    const closeLightbox = () => {
        lightbox.classList.remove("active");
        lightboxContent.src = "";
    };

    galleryImgs.forEach((img) => {
        img.addEventListener("click", function () {
            lightboxContent.src = this.src;
            lightbox.classList.add("active");
        });
    });

    lightbox.addEventListener("click", closeLightbox);

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && lightbox.classList.contains("active")) {
            closeLightbox();
        }
    });
}

function initCodeCopyButtons() {
    const copyButtons = document.querySelectorAll(".btn-copy-code");
    if (copyButtons.length === 0) return;

    const showCopied = (btn, original) => {
        btn.textContent = "Copied";
        setTimeout(() => {
            btn.textContent = original;
        }, 1400);
    };

    copyButtons.forEach((btn) => {
        btn.addEventListener("click", function () {
            const targetText = this.getAttribute("data-copy");
            if (!targetText) return;
            const original = this.textContent;

            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(targetText).then(() => {
                    showCopied(this, original);
                }).catch(() => {
                });
                return;
            }

            const tempInput = document.createElement("textarea");
            tempInput.value = targetText;
            tempInput.setAttribute("readonly", "");
            tempInput.style.position = "fixed";
            tempInput.style.opacity = "0";
            document.body.appendChild(tempInput);
            tempInput.select();
            try {
                document.execCommand("copy");
                showCopied(this, original);
            } catch (e) {
            }
            document.body.removeChild(tempInput);
        });
    });
}

function initBackButtons() {
    const backLinks = document.querySelectorAll("[data-back]");
    if (backLinks.length === 0) return;

    backLinks.forEach((el) => {
        el.addEventListener("click", function (e) {
            let canGoBack = false;
            try {
                if (
                    window.location.protocol !== "file:" &&
                    document.referrer &&
                    new URL(document.referrer).origin === window.location.origin &&
                    document.referrer !== window.location.href &&
                    window.history.length > 1
                ) {
                    canGoBack = true;
                }
            } catch (err) {
            }

            if (canGoBack) {
                e.preventDefault();
                window.history.back();
            } else if (this.tagName !== "A") {
                const fallback = this.getAttribute("data-fallback") || "../";
                window.location.href = fallback;
            }
        });
    });
}

document.addEventListener("DOMContentLoaded", function () {
    initBackButtons();
    initProjectSearch();
    initLightbox();
    initCodeCopyButtons();
});

