const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

menuToggle?.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  navigation?.classList.toggle("is-open", !isExpanded);
});

navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle?.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  });
});

const planTabs = document.querySelectorAll(".plan-tab");
const planPanels = document.querySelectorAll(".plan-panel");

planTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const selectedPlan = tab.dataset.plan;
    planTabs.forEach((item) => {
      const isSelected = item === tab;
      item.classList.toggle("is-active", isSelected);
      item.setAttribute("aria-selected", String(isSelected));
      item.setAttribute("tabindex", isSelected ? "0" : "-1");
    });
    planPanels.forEach((panel) => {
      const isSelected = panel.id === `${selectedPlan}-plans`;
      panel.hidden = !isSelected;
      panel.classList.toggle("is-active", isSelected);
    });
  });
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
