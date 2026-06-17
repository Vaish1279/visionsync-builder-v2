// ======================
// THEME SYSTEM
// ======================

const themes = {
  blue: {
    primary: "#3b82f6",
    secondary: "#8b5cf6"
  },

  purple: {
    primary: "#8b5cf6",
    secondary: "#c084fc"
  },

  green: {
    primary: "#22c55e",
    secondary: "#4ade80"
  },

  orange: {
    primary: "#f97316",
    secondary: "#fb923c"
  },

  dark: {
    primary: "#475569",
    secondary: "#64748b"
  }
};

// ======================
// CHANGE THEME
// ======================

function changeTheme(theme) {

  document.documentElement.style.setProperty(
    "--primary",
    themes[theme].primary
  );

  document.documentElement.style.setProperty(
    "--secondary",
    themes[theme].secondary
  );
}

// ======================
// DEVICE SWITCHER
// ======================

function changeDevice(device) {

  const preview =
    document.getElementById("previewFrame");

  preview.classList.remove(
    "desktop",
    "android",
    "iphone"
  );

  preview.classList.add(device);
}

// ======================
// PAGE SWITCHER
// ======================

function switchPage(page) {

  const heroText =
    document.getElementById("heroText");

  const heroSub =
    document.getElementById("heroSub");

  if (page === "home") {

    heroText.textContent =
      "Build Consistent Websites";

    heroSub.textContent =
      "Preview layouts, test responsiveness and generate reusable structures.";
  }

  else if (page === "about") {

    heroText.textContent =
      "About VisionSync";

    heroSub.textContent =
      "Frontend builder focused on consistency and speed.";
  }

  else if (page === "contact") {

    heroText.textContent =
      "Let's Build Together";

    heroSub.textContent =
      "Create beautiful interfaces with VisionSync.";
  }

  generateCode();
}

// ======================
// LIVE EDITOR
// ======================

function applyChanges() {

  const websiteName =
    document.getElementById("websiteName").value;

  const heroHeading =
    document.getElementById("heroHeading").value;

  if (websiteName.trim() !== "") {

    document.getElementById("logoText")
      .textContent = websiteName;
  }

  if (heroHeading.trim() !== "") {

    document.getElementById("heroText")
      .textContent = heroHeading;
  }

  generateCode();
}

// ======================
// CODE GENERATOR
// ======================

function generateCode() {

  const logo =
    document.getElementById("logoText").textContent;

  const heading =
    document.getElementById("heroText").textContent;

  const code = `
<nav>
  ${logo}
</nav>

<section class="hero">
  <h1>${heading}</h1>

  <button>
    Get Started
  </button>
</section>

<section class="cards">

  <div class="card">
    Theme System
  </div>

  <div class="card">
    Device Preview
  </div>

  <div class="card">
    Code Generator
  </div>

</section>

<footer>
  © ${logo}
</footer>
`;

  document.getElementById("generatedCode")
    .textContent = code;
}

// ======================
// COPY CODE
// ======================

function copyCode() {

  const code =
    document.getElementById("generatedCode")
      .textContent;

  navigator.clipboard.writeText(code);

  alert("Code Copied Successfully 🚀");
}

// ======================
// INITIAL LOAD
// ======================

window.addEventListener(
  "load",
  generateCode
);