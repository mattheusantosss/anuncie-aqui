document.addEventListener("DOMContentLoaded", function () {
  const leadForm = document.getElementById("lead-form");
  if (leadForm) {
    leadForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const button = leadForm.querySelector(".lp-btn-primary");
      if (button) {
        button.disabled = true;
        button.textContent = "Enviando...";
        setTimeout(() => {
          button.disabled = false;
          button.textContent = "Anunciar meu imóvel agora!";
        }, 1200);
      }
    });
  }

  const modalBackdrop = document.getElementById("whatsapp-modal");
  const openModalBtn = document.getElementById("open-whatsapp-modal");
  const closeModalBtn = document.getElementById("close-whatsapp-modal");
  const optionChips = document.querySelectorAll(".lp-option-chip");
  const optionsContainer = document.getElementById("whatsapp-options");
  const whatsappForm = document.getElementById("whatsapp-form");
  const segmentInput = document.getElementById("whats_segment");
  const heroValorInput = document.getElementById("valor_estimado");
  const modalValorInput = document.getElementById("whats_valor_estimado");
  const faqItems = document.querySelectorAll(".lp-faq-item");
  const benefitCards = document.querySelectorAll(".lp-benefit-item");
  const offerTabs = document.querySelectorAll(".lp-offer-tab");
  const offerPanels = document.querySelectorAll(".lp-offer-panel");

  const WHATS_CONFIG = {
    "aluguéis_rs": {
      number: "555195081247",
      baseMessage: "Olá!\nGostaria de colocar meu imóvel para locação, poderia me auxiliar?"
    },
    "aluguéis_sc": {
      number: "555195081247",
      baseMessage: "Olá!\nGostaria de colocar meu imóvel para locação, poderia me auxiliar?"
    },
    "aluguéis_sp": {
      number: "555195081247",
      baseMessage: "Olá!\nGostaria de colocar meu imóvel para locação, poderia me auxiliar?"
    },
    "vendas_rs": {
      number: "555196764611",
      baseMessage: "Olá!\nGostaria de colocar meu imóvel para venda, poderia me auxiliar?"
    },
    "vendas_sc": {
      number: "555196764611",
      baseMessage: "Olá!\nGostaria de colocar meu imóvel para venda, poderia me auxiliar?"
    },
    "vendas_sp": {
      number: "555196764611",
      baseMessage: "Olá!\nGostaria de colocar meu imóvel para venda, poderia me auxiliar?"
    }
  };

  function setupCurrencyMask(input) {
    if (!input) return;

    function formatValue(raw) {
      const digits = raw.replace(/\D/g, "");
      if (!digits) return "";
      const number = parseInt(digits, 10);
      const value = (number / 100).toFixed(2).replace(".", ",");
      return (
        "R$ " + value.replace(/\B(?=(\d{3})+(?!\d))/g, ".")
      );
    }

    function handle() {
      input.value = formatValue(input.value);
    }

    input.addEventListener("input", handle);
    input.addEventListener("blur", handle);
  }

  setupCurrencyMask(heroValorInput);
  setupCurrencyMask(modalValorInput);

  function openModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.add("is-open");
    modalBackdrop.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("is-open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    if (whatsappForm) {
      whatsappForm.classList.add("is-hidden");
      whatsappForm.reset();
    }
    optionChips.forEach((chip) => chip.classList.remove("is-selected"));
    if (optionsContainer) {
      optionsContainer.classList.remove("is-single-selected");
    }
  }

  if (openModalBtn && modalBackdrop) {
    openModalBtn.addEventListener("click", openModal);
  }

  if (closeModalBtn && modalBackdrop) {
    closeModalBtn.addEventListener("click", closeModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", function (event) {
      if (event.target === modalBackdrop) {
        closeModal();
      }
    });
  }

  optionChips.forEach((chip) => {
    chip.addEventListener("click", function () {
      optionChips.forEach((c) => c.classList.remove("is-selected"));
      chip.classList.add("is-selected");

      const key = chip.getAttribute("data-whats-key");
      if (segmentInput && key) {
        segmentInput.value = key;
      }

      if (whatsappForm) {
        whatsappForm.classList.remove("is-hidden");
      }

      if (optionsContainer) {
        optionsContainer.classList.add("is-single-selected");
      }
    });
  });

  if (whatsappForm) {
    whatsappForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const formData = new FormData(whatsappForm);

      const segment = formData.get("whats_segment");
      const nome = formData.get("whats_nome");
      const email = formData.get("whats_email");
      const tipoImovel = formData.get("whats_tipo_imovel");
      const tipoComercializacao = formData.get("whats_tipo_comercializacao");
      const finalidade = formData.get("whats_finalidade");
      const valorEstimado = formData.get("whats_valor_estimado");

      const segmentKey = typeof segment === "string" ? segment : "";
      const config = WHATS_CONFIG[segmentKey];

      if (!config) {
        alert("Canal de WhatsApp ainda não configurado. Peça ao time para definir os números.");
        return;
      }

      const text = [
        config.baseMessage,
        "",
        `Segmento: ${segmentKey}`,
        `Nome: ${nome}`,
        `E-mail: ${email}`,
        `Tipo de imóvel: ${tipoImovel || "-"}`,
        `Tipo de comercialização: ${tipoComercializacao || "-"}`,
        `Finalidade: ${finalidade || "-"}`,
        `Valor estimado: ${valorEstimado || "-"}`
      ].join("\n");

      const url = `https://wa.me/${encodeURIComponent(config.number)}?text=${encodeURIComponent(text)}`;
      window.open(url, "_blank");
    });
  }

  // FAQ acordeão
  faqItems.forEach((item) => {
    const toggle = item.querySelector(".lp-faq-toggle");
    if (!toggle) return;

    toggle.addEventListener("click", function () {
      const isOpen = item.classList.contains("is-open");
      // Fecha todos
      faqItems.forEach((it) => it.classList.remove("is-open"));
      // Abre somente o clicado, se não estava aberto
      if (!isOpen) {
        item.classList.add("is-open");
      }
    });
  });

  // Animação dos cards de benefícios ao entrar na tela
  if ("IntersectionObserver" in window && benefitCards.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    benefitCards.forEach((card) => observer.observe(card));
  } else {
    benefitCards.forEach((card) => card.classList.add("is-visible"));
  }

  // Tabs da seção de oferta (Alugar / Vender)
  if (offerTabs.length && offerPanels.length) {
    offerTabs.forEach((tab) => {
      tab.addEventListener("click", function () {
        const target = tab.getAttribute("data-offer-tab");
        if (!target) return;

        offerTabs.forEach((t) => {
          t.classList.remove("is-active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("is-active");
        tab.setAttribute("aria-selected", "true");

        offerPanels.forEach((panel) => {
          const key = panel.getAttribute("data-offer-panel");
          panel.classList.toggle("is-active", key === target);
        });
      });
    });
  }
});

