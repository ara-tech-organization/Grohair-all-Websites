(function () {
  function optionLabel(option) {
    return option.textContent.trim();
  }

  function enhance(select) {
    if (select.dataset.enhanced) return;
    select.dataset.enhanced = "true";

    var variant = select.closest(".book-form") ? "book" : "contact";

    var wrapper = document.createElement("div");
    wrapper.className = "custom-select custom-select--" + variant;

    var trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "custom-select-trigger cs-empty";

    var panel = document.createElement("div");
    panel.className = "custom-select-options";
    panel.setAttribute("role", "listbox");

    var items = [];

    function sync() {
      var opt = select.options[select.selectedIndex];
      trigger.textContent = opt ? optionLabel(opt) : "";
      trigger.classList.toggle("cs-empty", !select.value);
      items.forEach(function (item) {
        item.classList.toggle("active", item.dataset.value === select.value);
      });
    }

    function openPanel() {
      wrapper.classList.add("open");
      document.addEventListener("click", onOutsideClick);
    }

    function closePanel() {
      wrapper.classList.remove("open");
      document.removeEventListener("click", onOutsideClick);
    }

    function onOutsideClick(e) {
      if (!wrapper.contains(e.target)) closePanel();
    }

    Array.prototype.forEach.call(select.options, function (option) {
      if (option.disabled) return;
      var item = document.createElement("div");
      item.className = "custom-option";
      item.setAttribute("role", "option");
      item.dataset.value = option.value;
      item.textContent = optionLabel(option);
      item.addEventListener("click", function () {
        select.value = option.value;
        select.dispatchEvent(new Event("change", { bubbles: true }));
        sync();
        closePanel();
      });
      items.push(item);
      panel.appendChild(item);
    });

    trigger.addEventListener("click", function () {
      wrapper.classList.contains("open") ? closePanel() : openPanel();
    });

    trigger.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closePanel();
      if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openPanel();
      }
    });

    select.addEventListener("change", sync);
    select.tabIndex = -1;
    select.setAttribute("aria-hidden", "true");

    select.parentNode.insertBefore(wrapper, select);
    wrapper.appendChild(select);
    wrapper.appendChild(trigger);
    wrapper.appendChild(panel);

    sync();
  }

  document.addEventListener("DOMContentLoaded", function () {
    document
      .querySelectorAll(".book-select, .contact-form select")
      .forEach(enhance);
  });
})();
