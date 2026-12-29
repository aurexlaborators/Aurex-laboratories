
/* =========================================================
   AUREX LABORATORIES
   Main JavaScript
   Version: 2.0
   ========================================================= */

(() => {
  "use strict";

  /* ---------------------------------------------------------
     1. CONFIGURATION
     --------------------------------------------------------- */

  const CONFIG = {
    whatsappNumber: "252639008373",

    // Temporary Google Play search link.
    // Replace with the official app URL after publication.
    playStoreUrl:
      "https://play.google.com/store/search?q=AUREX%20Laboratories&c=apps",

    // Replace when the Android app has a real deep link.
    appDeepLink: "",

    demoSampleId: "AX-2026-0001",

    demoSample: {
      specimen: "Green demonstration specimen",
      status: "Fictional example — not a real test result",
      scope: "Illustrative visual description only"
    }
  };


  /* ---------------------------------------------------------
     2. HELPER FUNCTIONS
     --------------------------------------------------------- */

  const $ = (selector, parent = document) => {
  return parent.querySelector(selector);
};

const $$ = (selector, parent = document) => {
  return Array.from(parent.querySelectorAll(selector));
};

  const getValue = (id) => {
    const element = document.getElementById(id);
    return element ? element.value.trim() : "";
  };

  const setText = (id, value) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  };

  const showToast = (message) => {
    const toast = $("#toast");

    if (!toast) {
      console.info("AUREX:", message);
      return;
    }

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(showToast.timeout);

    showToast.timeout = setTimeout(() => {
      toast.classList.remove("show");
    }, 3000);
  };


  /* ---------------------------------------------------------
     3. MOBILE NAVIGATION
     --------------------------------------------------------- */

  const menuToggle = $("#menuToggle");
  const closeMenuButton = $("#closeMenu");
  const mobileMenu = $("#mobileMenu");
  const menuBackdrop = $("#menuBackdrop");

  function openMobileMenu() {
    if (!mobileMenu) return;

    mobileMenu.classList.add("open");
    mobileMenu.setAttribute("aria-hidden", "false");

    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", "true");
    }

    if (menuBackdrop) menuBackdrop.classList.add("open");
    document.body.classList.add("menu-open");
  }

  function closeMobileMenu() {
    if (!mobileMenu) return;

    mobileMenu.classList.remove("open");
    mobileMenu.setAttribute("aria-hidden", "true");

    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", "false");
    }

    if (menuBackdrop) menuBackdrop.classList.remove("open");
    document.body.classList.remove("menu-open");
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      const isOpen =
        mobileMenu &&
        mobileMenu.classList.contains("open");

      if (isOpen) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });
  }

  if (closeMenuButton) {
    closeMenuButton.addEventListener("click", closeMobileMenu);
  }

  if (menuBackdrop) {
    menuBackdrop.addEventListener("click", closeMobileMenu);
  }

  $$("#mobileMenu a").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMobileMenu();
    }
  });


  /* ---------------------------------------------------------
     4. MULTILINGUAL SYSTEM
     English / Somali / Amharic
     --------------------------------------------------------- */

  const translations = {

    en: {
      announcement: "Independent mineral & gemstone identification",
      navAbout: "About",
      navServices: "Services",
      navResearch: "Principles",
      navDiscover: "Discover",
      navStore: "Store",
      navApp: "App access",
      navVerify: "Verification",
      navContact: "Contact",
      requestTest: "Request a test ↗",

      heroEyebrow: "TRUSTED SCIENCE. REAL ANSWERS.",
      heroCopy:
        "Scientific services for minerals, gemstones and metals — with transparent methods, clear limitations, and reports you can verify.",
      exploreServices: "Explore our services ↗",
      howVerify: "How verification works",
      heroTrust: "Every stone has a story.",
      heroTrustSub: "We help you understand it.",

      accessTitle: "Choose Your Access",
      accessIntro:
        "Use the AUREX digital experience on the web or Android app."
    },

    so: {
      announcement: "Aqoonsiga macdanta iyo dhagaxyada qaaliga ah",
      navAbout: "Nagu saabsan",
      navServices: "Adeegyada",
      navResearch: "Mabaadi'da",
      navDiscover: "Baro",
      navStore: "Dukaanka",
      navApp: "App-ka",
      navVerify: "Xaqiijinta",
      navContact: "Nala soo xidhiidh",
      requestTest: "Codso baadhitaan ↗",

      heroEyebrow: "CILMI LA AAMINI KARO. JAWAABO CAD.",
      heroCopy:
        "Adeegyo cilmiyeed oo ku saabsan macdanta, dhagaxyada qaaliga ah iyo biraha — habab cad, xaddidaad la sharxay iyo warbixinno la xaqiijin karo.",
      exploreServices: "Eeg adeegyadayada ↗",
      howVerify: "Sida xaqiijintu u shaqayso",
      heroTrust: "Dhagax kastaa wuxuu leeyahay sheeko.",
      heroTrustSub: "Waxaan kaa caawinaynaa inaad fahanto.",

      accessTitle: "Dooro adeeggaaga",
      accessIntro:
        "Isticmaal adeegyada dijitaalka ah ee AUREX adigoo adeegsanaya website-ka ama Android app-ka."
    },

    am: {
      announcement: "የማዕድን እና የከበሩ ድንጋዮች መለያ",
      navAbout: "ስለ እኛ",
      navServices: "አገልግሎቶች",
      navResearch: "መርሆዎች",
      navDiscover: "ይወቁ",
      navStore: "መደብር",
      navApp: "መተግበሪያ",
      navVerify: "ማረጋገጫ",
      navContact: "ያግኙን",
      requestTest: "ምርመራ ይጠይቁ ↗",

      heroEyebrow: "ታማኝ ሳይንስ። ግልጽ መልሶች።",
      heroCopy:
        "ለማዕድናት፣ ለከበሩ ድንጋዮች እና ለብረቶች ሳይንሳዊ አገልግሎቶች፤ ግልጽ ዘዴዎች፣ ግልጽ ገደቦች እና ሊረጋገጡ የሚችሉ ሪፖርቶች።",
      exploreServices: "አገልግሎቶቻችንን ይመልከቱ ↗",
      howVerify: "ማረጋገጫው እንዴት ይሰራል",
      heroTrust: "እያንዳንዱ ድንጋይ ታሪክ አለው።",
      heroTrustSub: "እንዲረዱት እንረዳዎታለን።",

      accessTitle: "የአገልግሎት አማራጭዎን ይምረጡ",
      accessIntro:
        "የAUREX ዲጂታል አገልግሎትን በድረ-ገጽ ወይም በAndroid መተግበሪያ ይጠቀሙ።"
    }
  };

  let currentLanguage = "en";

  function changeLanguage(language) {
    if (!translations[language]) return;

    currentLanguage = language;

    document.documentElement.lang = language;

    $$("[data-i18n]").forEach((element) => {
      const key = element.getAttribute("data-i18n");
      const translated = translations[language][key];

      if (translated) {
        element.textContent = translated;
      }
    });

    const languageButton = $("#languageToggle");

    if (languageButton) {
      const labels = {
        en: "English",
        so: "Soomaali",
        am: "አማርኛ"
      };

      languageButton.textContent = labels[language];
      languageButton.setAttribute(
        "aria-label",
        "Current language: " + labels[language]
      );
    }

    const languageSelect = $("#apx-lang-select");

    if (languageSelect) {
      languageSelect.value = language;
    }

    closeMobileMenu();
  }

  function nextLanguage() {
    const languages = ["en", "so", "am"];
    const currentIndex = languages.indexOf(currentLanguage);
    const nextIndex = (currentIndex + 1) % languages.length;

    changeLanguage(languages[nextIndex]);
  }

  const languageButton = $("#languageToggle");

  if (languageButton) {
    languageButton.addEventListener("click", nextLanguage);
  }

  const languageSelect = $("#apx-lang-select");

  if (languageSelect) {
    languageSelect.addEventListener("change", (event) => {
      changeLanguage(event.target.value);
    });
  }


  /* ---------------------------------------------------------
     5. GEM TRACE DEMO VERIFICATION
     --------------------------------------------------------- */

  const verifyForm = $("#verifyForm");

  if (verifyForm) {
    verifyForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const enteredId = getValue("verifyId").toUpperCase();
      const result = $("#verifyResult");

      if (!result) return;

      if (!enteredId) {
        showToast("Please enter a Sample ID.");
        return;
      }

      if (enteredId === CONFIG.demoSampleId) {
        result.innerHTML = `
          <span class="result-pill">DEMO RECORD</span>
          <h4>${CONFIG.demoSampleId}</h4>
          <p><b>Specimen:</b> ${CONFIG.demoSample.specimen}</p>
          <p><b>Status:</b> ${CONFIG.demoSample.status}</p>
          <p><b>Scope:</b> ${CONFIG.demoSample.scope}</p>
        `;

        showToast("Demo record found.");
      } else {
        result.innerHTML = `
          <span class="result-pill">NOT FOUND</span>
          <h4>Record not found</h4>
          <p>No matching record exists in this local demonstration.</p>
          <p>Please check the Sample ID.</p>
        `;

        showToast("No matching demo record.");
      }
    });
  }


  /* ---------------------------------------------------------
     6. CERTIFICATE PREVIEW
     --------------------------------------------------------- */

  const certificateForm = $("#certificateForm");
  const certificateImageInput = $("#certImage");
  const certificateDateInput = $("#certDate");
  if (certificateDateInput && !certificateDateInput.value) {
    const today = new Date();
    certificateDateInput.value = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  }

  function fieldValue(id, fallback = "—") {
    const value = getValue(id);
    return value && value.trim() ? value.trim() : fallback;
  }

  function updateCertificatePreview() {
    setText("previewCustomer", fieldValue("certCustomer", "Customer name"));
    setText("previewId", fieldValue("certId"));
    setText("previewIdSmall", fieldValue("certId"));
    setText("previewCertNo", fieldValue("certId"));
    setText("previewDate", fieldValue("certDate"));
    setText("previewSpecimen", fieldValue("certSpecimen", "Specimen description"));
    setText("previewKind", fieldValue("certKind"));
    setText("previewColor", fieldValue("certColor"));
    setText("previewShape", fieldValue("certShape"));
    setText("previewWeight", fieldValue("certWeight"));
    setText("previewDimensions", fieldValue("certDimensions"));
    setText("previewRI", fieldValue("certRI"));
    setText("previewSG", fieldValue("certSG"));
    setText("previewMethod", fieldValue("certMethod"));
    setText("previewFinding", fieldValue("certFinding", "No observation entered."));
    setText("previewLimit", fieldValue("certLimit", "No limitations entered."));

    const status = getValue("certType") === "OFFICIAL"
      ? "OFFICIAL LAB — PENDING AUTHORIZED SIGN-OFF"
      : "PRELIMINARY — NOT LAB VERIFIED";
    setText("previewStatus", status);
  }

  if (certificateForm) {
    certificateForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!certificateForm.reportValidity()) return;
      updateCertificatePreview();
      showToast("Certificate preview updated. Review all details before printing.");
    });
  }

  ["certCustomer", "certType", "certId", "certDate", "certSpecimen", "certKind", "certColor", "certShape", "certWeight", "certDimensions", "certRI", "certSG", "certMethod", "certFinding", "certLimit"].forEach((id) => {
    const field = document.getElementById(id);
    if (field) field.addEventListener("input", updateCertificatePreview);
    if (field) field.addEventListener("change", updateCertificatePreview);
  });

  if (certificateImageInput) {
    certificateImageInput.addEventListener("change", () => {
      const file = certificateImageInput.files && certificateImageInput.files[0];
      const image = $("#previewImage");
      const placeholder = $("#previewImagePlaceholder");
      if (!file || !image) return;
      if (!file.type.startsWith("image/")) {
        showToast("Please choose an image file.");
        certificateImageInput.value = "";
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        image.src = reader.result;
        image.hidden = false;
        if (placeholder) placeholder.hidden = true;
      };
      reader.readAsDataURL(file);
    });
  }


  /* ---------------------------------------------------------
     7. PRINT / SAVE CERTIFICATE AS PDF
     --------------------------------------------------------- */

  const printButton = $("#printCertificate");

  if (printButton) {
    printButton.addEventListener("click", () => {
      updateCertificatePreview();

      const certificate = $("#certificatePreview");

      if (!certificate) {
        showToast("Certificate preview was not found.");
        return;
      }

      window.print();
    });
  }


  /* ---------------------------------------------------------
     8. ANDROID APP / GOOGLE PLAY
     --------------------------------------------------------- */

  const playStoreButton = $("#playStoreButton");
  const openAppButton = $("#openAppButton");

  if (playStoreButton) {
    playStoreButton.href = CONFIG.playStoreUrl;
    playStoreButton.target = "_blank";
    playStoreButton.rel = "noopener noreferrer";
  }

  if (openAppButton) {
    openAppButton.addEventListener("click", () => {
      if (CONFIG.appDeepLink) {
        window.location.href = CONFIG.appDeepLink;
      } else {
        showToast(
          "The AUREX Android app link will be enabled after app publication."
        );
      }
    });
  }


  /* ---------------------------------------------------------
     9. FREE / PREMIUM PLAN SELECTION
     --------------------------------------------------------- */

  let selectedPlan = "";

  const registrationBox = $("#registration");
  const paymentBox = $("#payment");

  function showRegistration(plan) {
    selectedPlan = plan;

    if (registrationBox) {
      registrationBox.hidden = false;
      registrationBox.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    }

    if (paymentBox) {
      paymentBox.hidden = true;
    }

    const registrationTitle =
      registrationBox && $("h2", registrationBox);

    if (registrationTitle) {
      registrationTitle.textContent =
        plan === "premium"
          ? "Create Your Account — Premium Access"
          : "Create Your Account — Free Access";
    }

    showToast(
      plan === "premium"
        ? "Premium plan selected."
        : "Free plan selected."
    );
  }

  $$(".choose-plan").forEach((button) => {
    button.addEventListener("click", () => {
      const plan = button.getAttribute("data-plan");

      if (plan !== "free" && plan !== "premium") return;

      showRegistration(plan);
    });
  });


  /* ---------------------------------------------------------
     10. REGISTRATION DEMONSTRATION
     --------------------------------------------------------- */

  const registerForm = $("#registerForm");

  let temporaryCustomer = null;

  if (registerForm) {
    registerForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!registerForm.reportValidity()) return;

      temporaryCustomer = {
        fullName: getValue("fullName"),
        phone: getValue("phone"),
        email: getValue("email"),
        plan: selectedPlan
      };

      if (!temporaryCustomer.fullName ||
          !temporaryCustomer.phone) {
        showToast("Please complete the required fields.");
        return;
      }

      if (selectedPlan === "premium") {
        if (paymentBox) {
          paymentBox.hidden = false;
          paymentBox.scrollIntoView({
            behavior: "smooth",
            block: "center"
          });
        }

        showToast(
          "Registration details received in this demo. Continue to payment instructions."
        );
      } else {
        showToast(
          "Free access selected. Real account creation requires backend authentication."
        );
      }
    });
  }


  /* ---------------------------------------------------------
     11. COPY PAYMENT NUMBERS
     --------------------------------------------------------- */

  async function copyText(text) {
    try {
      if (navigator.clipboard &&
          window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const temporaryInput = document.createElement("textarea");

        temporaryInput.value = text;
        temporaryInput.style.position = "fixed";
        temporaryInput.style.opacity = "0";

        document.body.appendChild(temporaryInput);
        temporaryInput.select();

        const copied = document.execCommand("copy");
        temporaryInput.remove();

        if (!copied) throw new Error("Copy failed");
      }

      showToast("Number copied: " + text);
    } catch (error) {
      showToast("Copy failed. Please copy the number manually.");
    }
  }

  $$(".copy-number").forEach((button) => {
    button.addEventListener("click", () => {
      const number = button.getAttribute("data-number");

      if (number) {
        copyText(number);
      }
    });
  });


  /* ---------------------------------------------------------
     12. PAYMENT SUBMISSION DEMONSTRATION
     --------------------------------------------------------- */

  const paymentForm = $("#paymentForm");

  if (paymentForm) {
    paymentForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!paymentForm.reportValidity()) return;

      const method = getValue("method");
      const transactionId = getValue("transaction");
      const senderPhone = getValue("senderPhone");

      if (!method || !transactionId || !senderPhone) {
        showToast("Please complete all payment fields.");
        return;
      }

      const paymentStatus = $("#paymentStatus");

      if (paymentStatus) {
        paymentStatus.textContent =
          "DEMO ONLY: Your details have not been sent to AUREX, " +
          "and no payment has been verified. A secure backend " +
          "and admin review are required.";
      }

      showToast(
        "Demo submission complete. No real payment was processed."
      );
    });
  }


  /* ---------------------------------------------------------
     13. WHATSAPP CONTACT FORM
     --------------------------------------------------------- */

  const contactForm = $("#contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!contactForm.reportValidity()) return;

      const name = getValue("contactName");
      const service = getValue("service");
      const message = getValue("message");

      const whatsappMessage = [
        "Hello AUREX Laboratories,",
        "",
        "My name: " + name,
        "Service required: " + service,
        "",
        "Sample details / question:",
        message,
        "",
        "Please guide me on the next step."
      ].join("\n");

      const whatsappUrl =
        "https://wa.me/" +
        CONFIG.whatsappNumber +
        "?text=" +
        encodeURIComponent(whatsappMessage);

      window.open(
        whatsappUrl,
        "_blank",
        "noopener,noreferrer"
      );
    });
  }


  /* ---------------------------------------------------------
     14. SPECIMEN IMAGE PREVIEW
     --------------------------------------------------------- */

  const imageInput = $("#stoneImage");
  const imagePreview = $("#imagePreview");
  const stonePreviewImage = $("#stonePreviewImage");

  if (imageInput && imagePreview && stonePreviewImage) {
    imageInput.addEventListener("change", () => {
      const file = imageInput.files && imageInput.files[0];
      if (!file) {
        imagePreview.hidden = true;
        stonePreviewImage.removeAttribute("src");
        return;
      }
      if (!file.type.startsWith("image/")) {
        showToast("Please select an image file.");
        imageInput.value = "";
        imagePreview.hidden = true;
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        stonePreviewImage.src = event.target.result;
        imagePreview.hidden = false;
      };
      reader.onerror = () => showToast("Could not read the selected image.");
      reader.readAsDataURL(file);
    });
  }


  /* ---------------------------------------------------------
     16. FOOTER YEAR
     --------------------------------------------------------- */

  const yearElement = $("#year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }


  /* ---------------------------------------------------------
     17. INITIAL PAGE SETUP
     --------------------------------------------------------- */

  changeLanguage("en");

  updateCertificatePreview();

  console.info(
    "AUREX Laboratories JavaScript loaded successfully."
  );

/* ==================================
   AUREX LABORATORIES AUTHENTICATION
   Supabase Auth - hardened customer flow
================================== */

const AUREX_SUPABASE_URL = "https://jhsflwzcmapxlopkgnnf.supabase.co";
const AUREX_SUPABASE_KEY = "sb_publishable_t6XauBlKcCVsd_kwuw_ayA_N2HQ0PJ5";

const authStatus = document.getElementById("auth-status");
const authFullName = document.getElementById("auth-full-name");
const authMobile = document.getElementById("auth-mobile");
const authNationalId = document.getElementById("auth-national-id");
const authCountry = document.getElementById("auth-country");
const authEmail = document.getElementById("auth-email");
const authPassword = document.getElementById("auth-password");
const authConfirmPassword = document.getElementById("auth-confirm-password");
const authPrivacyConsent = document.getElementById("auth-privacy-consent");
const authRegisterFields = document.getElementById("auth-register-fields");
const authConfirmWrap = document.getElementById("auth-confirm-wrap");
const authRegister = document.getElementById("auth-register");
const authLogin = document.getElementById("auth-login");
const authLogout = document.getElementById("auth-logout");
const authSwitchMode = document.getElementById("auth-switch-mode");

let aurexSupabase = null;
let aurexAuthMode = "register";

function setAuthStatus(message) {
  if (authStatus) authStatus.textContent = message;
}

function setAuthBusy(isBusy) {
  [authRegister, authLogin, authLogout, authSwitchMode].forEach((button) => {
    if (button) button.disabled = isBusy;
  });
}

function setAurexAuthMode(mode) {
  aurexAuthMode = mode;
  const registering = mode === "register";
  if (authRegisterFields) authRegisterFields.hidden = !registering;
  if (authConfirmWrap) authConfirmWrap.hidden = !registering;
  if (authRegister) authRegister.hidden = !registering;
  if (authLogin) authLogin.hidden = registering;
  if (authSwitchMode) {
    authSwitchMode.textContent = registering
      ? "Already registered? Login"
      : "New to AUREX? Create Account";
  }
  if (authPassword) {
    authPassword.autocomplete = registering ? "new-password" : "current-password";
  }
  setAuthStatus(
    registering
      ? "Enter your details to create an AUREX account."
      : "Enter your email and password to log in."
  );
}

function showSignedInState(session) {
  const email = session && session.user ? session.user.email : "";
  setAuthStatus(email ? "Logged in as: " + email : "You are signed in.");
  updateAurexAIAuthUI(session);
  if (authRegister) authRegister.hidden = true;
  if (authLogin) authLogin.hidden = true;
  if (authSwitchMode) authSwitchMode.hidden = true;
  if (authRegisterFields) authRegisterFields.hidden = true;
  if (authConfirmWrap) authConfirmWrap.hidden = true;
  if (authLogout) authLogout.hidden = false;
}

async function initializeAurexAuth() {
  if (
    !window.supabase ||
    typeof window.supabase.createClient !== "function"
  ) {
    setAuthStatus("The secure login library did not load. Check your internet connection and refresh the page.");
    return;
  }

  if (!AUREX_SUPABASE_URL || !AUREX_SUPABASE_KEY) {
    setAuthStatus("AUREX account service is not configured yet.");
    return;
  }

  aurexSupabase = window.supabase.createClient(
    AUREX_SUPABASE_URL,
    AUREX_SUPABASE_KEY
  );

  try {
    const { data, error } = await aurexSupabase.auth.getSession();
    if (error) throw error;

    if (data.session) {
      showSignedInState(data.session);
    } else {
      if (authLogout) authLogout.hidden = true;
      if (authSwitchMode) authSwitchMode.hidden = false;
      setAurexAuthMode("register");
      updateAurexAIAuthUI(null);
    }
  } catch (error) {
    setAuthStatus("Unable to check your account session: " + error.message);
  }

  aurexSupabase.auth.onAuthStateChange((event, session) => {
    if (event === "SIGNED_IN" && session) {
      showSignedInState(session);
    } else if (event === "SIGNED_OUT") {
      if (authLogout) authLogout.hidden = true;
      if (authSwitchMode) authSwitchMode.hidden = false;
      setAurexAuthMode("register");
      setAuthStatus("You have successfully logged out.");
      updateAurexAIAuthUI(null);
    }
  });
}

// Create a new customer account.
if (authRegister) {
  authRegister.addEventListener("click", async () => {
    if (!aurexSupabase) {
      setAuthStatus("Account service is not connected. Refresh the page and try again.");
      return;
    }

    const fullName = authFullName.value.trim().replace(/\s+/g, " ");
    const mobile = authMobile.value.trim();
    const nationalId = authNationalId.value.trim();
    const country = authCountry.value.trim();
    const email = authEmail.value.trim().toLowerCase();
    const password = authPassword.value;
    const confirmPassword = authConfirmPassword.value;
    const nameParts = fullName.split(" ").filter(Boolean);

    if (nameParts.length < 3) {
      setAuthStatus("Please enter your full three-part name.");
      authFullName.focus();
      return;
    }
    if (!mobile || !nationalId || !country || !email || !password || !confirmPassword) {
      setAuthStatus("Please complete all required registration fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setAuthStatus("Please enter a valid email address.");
      authEmail.focus();
      return;
    }
    if (password.length < 8) {
      setAuthStatus("Password must contain at least 8 characters.");
      authPassword.focus();
      return;
    }
    if (password !== confirmPassword) {
      setAuthStatus("The passwords do not match.");
      authConfirmPassword.focus();
      return;
    }
    if (!authPrivacyConsent.checked) {
      setAuthStatus("Please agree to the Privacy Policy and Terms of Use.");
      return;
    }

    setAuthBusy(true);
    setAuthStatus("Creating your secure AUREX account...");
    try {
      const { data, error } = await aurexSupabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: window.location.href.split("#")[0],
          data: {
            full_name: fullName,
            mobile_number: mobile,
            national_id: nationalId,
            country
          }
        }
      });
      if (error) throw error;

      authPassword.value = "";
      authConfirmPassword.value = "";

      if (data.session) {
        showSignedInState(data.session);
      } else {
        setAuthStatus("Registration submitted. Check your email and confirm your address before logging in. If this message appears repeatedly, ask AUREX support to check the Supabase customer-profile SQL setup.");
      }
    } catch (error) {
      setAuthStatus("Registration failed: " + error.message);
    } finally {
      setAuthBusy(false);
    }
  });
}

// Switch between registration and login.
if (authSwitchMode) {
  authSwitchMode.addEventListener("click", () => {
    setAurexAuthMode(aurexAuthMode === "register" ? "login" : "register");
  });
}

// Customer login.
if (authLogin) {
  authLogin.addEventListener("click", async () => {
    if (!aurexSupabase) {
      setAuthStatus("Account service is not connected. Refresh the page and try again.");
      return;
    }

    const email = authEmail.value.trim().toLowerCase();
    const password = authPassword.value;
    if (!email || !password) {
      setAuthStatus("Please enter your email and password.");
      return;
    }

    setAuthBusy(true);
    setAuthStatus("Logging in...");
    try {
      const { data, error } = await aurexSupabase.auth.signInWithPassword({
        email,
        password
      });
      if (error) throw error;
      authPassword.value = "";
      showSignedInState(data.session);
    } catch (error) {
      setAuthStatus("Login failed: " + error.message);
    } finally {
      setAuthBusy(false);
    }
  });
}

// Customer logout.
if (authLogout) {
  authLogout.addEventListener("click", async () => {
    if (!aurexSupabase) return;
    setAuthBusy(true);
    setAuthStatus("Logging out...");
    try {
      const { error } = await aurexSupabase.auth.signOut();
      if (error) throw error;
    } catch (error) {
      setAuthStatus("Logout failed: " + error.message);
    } finally {
      setAuthBusy(false);
    }
  });
}

setAurexAuthMode("register");
initializeAurexAuth();

/* ==================================
   AUREX AI — AUTHENTICATED CLIENT
   Calls the aurex-agent Supabase Edge Function.
   The OpenAI API key is never exposed in this file.
================================== */
const aurexChatForm = document.getElementById("aurexChatForm");
const aurexChatMessage = document.getElementById("aurexChatMessage");
const aurexChatSend = document.getElementById("aurexChatSend");
const aurexChatStatus = document.getElementById("aurexChatStatus");
const aurexChatAnswer = document.getElementById("aurexChatAnswer");
const startAnalysisButton = document.getElementById("startAnalysis");
const scanStoneButton = document.getElementById("scanStone");
const uploadBox = document.getElementById("uploadBox");
const scanBox = document.getElementById("scanBox");
const scanStatus = document.getElementById("scanStatus");
const resultBox = document.getElementById("resultBox");
const preliminaryResult = document.getElementById("preliminaryResult");
const analysisAuthHint = document.getElementById("analysisAuthHint");
const stoneImageInput = document.getElementById("stoneImage");

function setAiStatus(element, message) {
  if (element) element.textContent = message;
}

async function getAurexSession() {
  if (!aurexSupabase) return null;
  const { data, error } = await aurexSupabase.auth.getSession();
  if (error) throw error;
  return data.session || null;
}

function updateAurexAIAuthUI(session) {
  const signedIn = Boolean(session && session.user);
  if (analysisAuthHint) {
    analysisAuthHint.textContent = signedIn
      ? "Your AUREX account is signed in. You can upload a specimen for preliminary analysis."
      : "Sign in to your AUREX account before uploading a specimen.";
  }
  if (startAnalysisButton) startAnalysisButton.textContent = signedIn
    ? "Continue to Specimen Upload"
    : "Sign In to Start Analysis";
  if (!signedIn && uploadBox) uploadBox.hidden = true;
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Could not read the selected image."));
    reader.readAsDataURL(file);
  });
}

async function invokeAurexAgent(body) {
  if (!aurexSupabase) throw new Error("AUREX account service is not ready. Refresh and sign in again.");
  const session = await getAurexSession();
  if (!session) throw new Error("Please sign in to your AUREX account first.");
  const { data, error } = await aurexSupabase.functions.invoke("aurex-agent", { body });
  if (error) {
    let message = error.message || "The AUREX AI request failed.";
    // Supabase FunctionsHttpError exposes the Edge Function response as context.
    // Read its safe JSON error so the customer sees a useful diagnostic.
    try {
      const response = error.context;
      if (response && typeof response.clone === "function") {
        const payload = await response.clone().json();
        if (payload && typeof payload.error === "string") message = payload.error;
      }
    } catch (_) {
      // Keep the SDK's original error message if the response is not JSON.
    }
    throw new Error(message);
  }
  if (!data || typeof data.answer !== "string" || !data.answer.trim()) {
    throw new Error("The AUREX AI service returned an empty or unexpected response.");
  }
  return data;
}

if (startAnalysisButton) {
  startAnalysisButton.addEventListener("click", async () => {
    try {
      const session = await getAurexSession();
      if (!session) {
        setAuthStatus("Please log in or create your AUREX account before using specimen analysis.");
        document.getElementById("aurex-auth")?.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
      if (uploadBox) {
        uploadBox.hidden = false;
        uploadBox.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      if (resultBox) resultBox.hidden = true;
    } catch (error) {
      setAuthStatus("Could not verify your session: " + error.message);
    }
  });
}

if (scanStoneButton) {
  scanStoneButton.addEventListener("click", async () => {
    const file = stoneImageInput && stoneImageInput.files && stoneImageInput.files[0];
    if (!file) {
      setAiStatus(scanStatus, "Please select a clear specimen photograph first.");
      if (scanBox) scanBox.hidden = false;
      return;
    }
    if (!/^image\/(jpeg|png|webp)$/i.test(file.type)) {
      setAiStatus(scanStatus, "Use a JPG, PNG or WebP image.");
      if (scanBox) scanBox.hidden = false;
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      setAiStatus(scanStatus, "The image is larger than 4 MB. Please choose a smaller image.");
      if (scanBox) scanBox.hidden = false;
      return;
    }
    scanStoneButton.disabled = true;
    if (scanBox) scanBox.hidden = false;
    if (resultBox) resultBox.hidden = true;
    setAiStatus(scanStatus, "AUREX AI is examining the photograph. This may take a moment...");
    try {
      const imageDataUrl = await fileToDataUrl(file);
      const data = await invokeAurexAgent({
        task: "image_analysis",
        message: "Assess this mineral or gemstone photograph. Explain visible features, plausible possibilities, what cannot be established from a photograph, and recommended physical tests. Do not claim a definitive identification.",
        imageDataUrl
      });
      if (preliminaryResult) preliminaryResult.textContent = data.answer;
      if (resultBox) {
        resultBox.hidden = false;
        resultBox.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      setAiStatus(scanStatus, "Preliminary image assessment completed. It is not a laboratory certificate.");
    } catch (error) {
      setAiStatus(scanStatus, "Analysis could not be completed: " + error.message);
    } finally {
      scanStoneButton.disabled = false;
    }
  });
}

if (aurexChatForm) {
  aurexChatForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const message = aurexChatMessage ? aurexChatMessage.value.trim() : "";
    if (message.length < 2) {
      setAiStatus(aurexChatStatus, "Please enter a question.");
      return;
    }
    if (message.length > 4000) {
      setAiStatus(aurexChatStatus, "Please keep your question under 4,000 characters.");
      return;
    }
    if (aurexChatSend) aurexChatSend.disabled = true;
    setAiStatus(aurexChatStatus, "AUREX AI is preparing your answer...");
    if (aurexChatAnswer) aurexChatAnswer.hidden = true;
    try {
      const data = await invokeAurexAgent({ task: "chat", message });
      if (aurexChatAnswer) {
        aurexChatAnswer.textContent = data.answer;
        aurexChatAnswer.hidden = false;
      }
      setAiStatus(aurexChatStatus, "Answer received from " + (data.agent || "AUREX AI") + ".");
      aurexChatMessage.value = "";
    } catch (error) {
      setAiStatus(aurexChatStatus, "AUREX AI could not respond: " + error.message);
    } finally {
      if (aurexChatSend) aurexChatSend.disabled = false;
    }
  });
}

})();
