// Progressively enhances <select class="js-custom-select"> into a
// custom-styled dropdown. The original <select> stays in the DOM
// (hidden) so existing form code (e.g. form.timeSlot.value) keeps working.
(function () {
  function closeAllExcept(exceptWrapper) {
    document.querySelectorAll(".custom-select-wrapper.open").forEach((w) => {
      if (w !== exceptWrapper) w.classList.remove("open");
    });
  }

  function enhanceSelect(select) {
    if (select.dataset.enhanced) return;
    select.dataset.enhanced = "true";
    select.classList.add("custom-select-native");

    const wrapper = document.createElement("div");
    wrapper.className = "custom-select-wrapper";
    select.parentNode.insertBefore(wrapper, select);
    wrapper.appendChild(select);

    const options = Array.from(select.options);
    const selectedOption = options.find((o) => o.value === select.value) || options[0];

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "custom-select-trigger";
    trigger.textContent = selectedOption ? selectedOption.textContent : "Select";
    if (!select.value) trigger.classList.add("cs-placeholder");
    wrapper.appendChild(trigger);

    const list = document.createElement("ul");
    list.className = "custom-select-options";
    options.forEach((opt) => {
      if (opt.disabled) return;
      const li = document.createElement("li");
      li.className = "custom-select-option";
      li.textContent = opt.textContent;
      li.dataset.value = opt.value;
      if (opt.value === select.value) li.classList.add("selected");

      li.addEventListener("click", () => {
        select.value = opt.value;
        select.dispatchEvent(new Event("change", { bubbles: true }));

        trigger.textContent = opt.textContent;
        trigger.classList.remove("cs-placeholder", "invalid");

        list.querySelectorAll(".custom-select-option").forEach((o) =>
          o.classList.remove("selected")
        );
        li.classList.add("selected");

        wrapper.classList.remove("open");
      });

      list.appendChild(li);
    });
    wrapper.appendChild(list);

    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = wrapper.classList.contains("open");
      closeAllExcept(wrapper);
      wrapper.classList.toggle("open", !isOpen);
    });
  }

  document.addEventListener("click", () => closeAllExcept(null));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllExcept(null);
  });

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("select.js-custom-select").forEach(enhanceSelect);
  });
})();
