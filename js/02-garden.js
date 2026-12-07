// AURELLE — Shared residence gallery overlay
// Handles gallery opening, closing and scroll restoration.

(() => {
    const el = id => document.getElementById(id);

    const sel = el('garden-selector');
    const modal = el('garden-overlay');
    const frame = el('garden-gallery');
    const close = el('garden-close');

    sel.src = 'residences/garden-selector.html';

    // Remember the active residence and original scroll position.
    let activeResidence = 'garden';
    let savedScrollX = 0;
    let savedScrollY = 0;
    let oldOverflow = '';

    function rememberPosition(residence) {
        activeResidence = residence;
        savedScrollX = window.scrollX;
        savedScrollY = window.scrollY;
        oldOverflow = document.body.style.overflow;
    }

    // Track which residence gallery is being opened.
    for (const key of ['signature', 'penthouse']) {
        window.addEventListener(
            'aurelle-open-' + key,
            () => rememberPosition(key)
        );
    }

    // Restore the original position when closing any gallery.
    function dismiss() {
        if (modal.hidden) return;

        modal.hidden = true;
        frame.src = 'about:blank';

        document.body.style.overflow = oldOverflow;

        const activeSelector = el(
            activeResidence + '-selector'
        );

        // Return keyboard focus to the correct residence
        // without automatically scrolling the page.
        activeSelector?.contentDocument
            ?.getElementById('open')
            ?.focus({ preventScroll: true });

        // Restore the exact position from before opening.
        window.scrollTo({
            left: savedScrollX,
            top: savedScrollY,
            behavior: 'instant'
        });

        requestAnimationFrame(() => {
            window.scrollTo({
                left: savedScrollX,
                top: savedScrollY,
                behavior: 'instant'
            });
        });
    }

    // Open the Garden Residences gallery.
    window.addEventListener('aurelle-open-garden', () => {
        rememberPosition('garden');

        modal.querySelector(
            '.garden-overlay-bar span'
        ).textContent =
            'Garden Residences · Interior gallery';

        modal.setAttribute(
            'aria-label',
            'Garden Residences interior gallery'
        );

        frame.title =
            'Garden Residences interior gallery';

        modal.hidden = false;
        document.body.style.overflow = 'hidden';

        frame.src = 'residences/garden-gallery.html';

        close.focus({ preventScroll: true });
    });

    // Close the shared gallery overlay.
    close.onclick = dismiss;

    // Allow closing with the Escape key.
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && !modal.hidden) {
            dismiss();
        }
    });

    // Support Escape inside the gallery iframe.
    frame.addEventListener('load', () => {
        frame.contentDocument?.addEventListener(
            'keydown',
            e => {
                if (
                    e.key === 'Escape' &&
                    !document.fullscreenElement &&
                    !modal.hidden
                ) {
                    dismiss();
                }
            }
        );
    });
})();
