/* FAQ section: category tabs and expandable questions. */
document.addEventListener("DOMContentLoaded", function () {
    var tabList = document.querySelector(".faq-tabs");
    if (!tabList) {
        return;
    }

    var tabs = Array.prototype.slice.call(tabList.querySelectorAll("[data-faq-tab]"));
    var panels = document.querySelectorAll("[data-faq-panel]");

    function activateTab(key, focus) {
        tabs.forEach(function (tab) {
            var isActive = tab.getAttribute("data-faq-tab") === key;
            tab.classList.toggle("is-active", isActive);
            tab.setAttribute("aria-selected", isActive ? "true" : "false");
            tab.setAttribute("tabindex", isActive ? "0" : "-1");
            if (isActive && focus) {
                tab.focus();
            }
        });
        panels.forEach(function (panel) {
            panel.classList.toggle("is-active", panel.getAttribute("data-faq-panel") === key);
        });
    }

    tabs.forEach(function (tab, index) {
        tab.addEventListener("click", function () {
            activateTab(tab.getAttribute("data-faq-tab"), false);
        });
        tab.addEventListener("keydown", function (event) {
            var next = null;
            if (event.key === "ArrowRight") {
                next = tabs[(index + 1) % tabs.length];
            } else if (event.key === "ArrowLeft") {
                next = tabs[(index - 1 + tabs.length) % tabs.length];
            } else if (event.key === "Home") {
                next = tabs[0];
            } else if (event.key === "End") {
                next = tabs[tabs.length - 1];
            }
            if (next) {
                event.preventDefault();
                activateTab(next.getAttribute("data-faq-tab"), true);
            }
        });
    });

    document.querySelectorAll(".faq-question").forEach(function (button) {
        button.addEventListener("click", function () {
            var item = button.closest(".faq-item");
            if (!item) {
                return;
            }
            var isOpen = item.classList.toggle("is-open");
            button.setAttribute("aria-expanded", isOpen ? "true" : "false");
        });
    });
});
