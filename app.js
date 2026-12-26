/* Anirudh Srivastava — Executive Personal Website JavaScript
 * Security rules:
 * - Zero innerHTML / outerHTML / document.write / insertAdjacentHTML
 * - All DOM rendering uses textContent + createElement + appendChild
 * - Strict client-side input validation with allow-lists & length caps
 */

(function () {
  "use strict";

  const FRAMEWORKS = {
    agentic: {
      badge: "AI Architecture",
      title: "The 50/50 Production Agent Blueprint",
      summary:
        "Moving Agentic AI from demo day to enterprise production is not a prompt-engineering problem—it is a systems engineering problem. A production AI agent is 50% probabilistic model and 50% deterministic harness.",
      points: [
        "3-Tier Policy vs. Execution Boundary: Put pricing, eligibility, and compliance rules in deterministic backend code (Tier 1), require verbatim clause citations (Tier 2), and fail closed to human specialists on edge cases (Tier 3).",
        "Atomic Commit Tools: Separate tools into Read-Only, Simulation, and Atomic Commit (bundling validation, idempotency, execution, and immutable audit receipt into one call).",
        "Calibrated Evaluations: Pair deterministic pre-gates and critique-first binary rubrics with human SME golden sets before CI/CD launch sign-off.",
        "Distributed Tracing & Dual Error Budgets: Use OpenTelemetry GenAI traces measured on p50 / p90 / p99 percentiles—never averages."
      ],
      takeaway:
        "Every MUST NOT written in a system prompt is a deterministic code gate waiting to be built."
    },
    trifecta: {
      badge: "Cybersecurity",
      title: "Closing the Lethal Trifecta",
      summary:
        "When three capabilities converge in one agent context—access to private data, exposure to untrusted external content, and ability to communicate externally—attackers can exfiltrate sensitive data regardless of prompt quality.",
      points: [
        "Deterministic Session Taint Tracking: Tag tools by untrusted input, output sensitivity, and external egress. Block or require HITL approval before crossing the boundary.",
        "Dual-LLM Isolation: Separate a Quarantined Reader LLM (no tools, no private data) from a Privileged Orchestrator LLM that only sees typed enums and IDs.",
        "Three-Tier Zero-Trust Identity: Decouple Human OAuth2/OIDC identity, Agent Workload identity, and short-lived ephemeral tool tokens. Eliminate god-mode service accounts.",
        "Out-of-Band Trusted Confirmation: Render deterministic approval cards outside conversational chat for high-consequence commit actions."
      ],
      takeaway:
        "Probabilistic prompt filters are helpful layers—never security boundaries."
    },
    tokenomics: {
      badge: "AI FinOps",
      title: "The 6-Layer AI Tokenomics Model",
      summary:
        "Optimizing for the lowest per-token sticker price is an architectural trap. Visible API bills represent only ~1/3 of Total Cost of Ownership; compounding retries, tail latency, broken evaluations, and human rework drive the hidden 2/3.",
      points: [
        "Layer 1 — Consumption Tier Mapping: Match SLA to compute (provisioned baseline, Flex/Batch for latency-tolerant traffic, hard loop spend ceilings).",
        "Layer 2 — Advisor / Executor Routing: Reserve frontier models for ~5–10% complex planning turns and route 90% of mechanical execution to efficient workhorse models.",
        "Layer 3 — Context & Prefix Caching: Eliminate context creep, load MCP tools dynamically, and maximize cache hit rates.",
        "Layer 4–6 — Output Caps, Durable State & Billing Telemetry: Govern reasoning token budgets, suspend human-approval waits at $0 idle cost, and tie live traces to CFO-grade Total Cost per Verified Outcome (TCVO)."
      ],
      takeaway:
        "A cheap model that fails verification and retries 5 times costs more than a right-sized model inside a lean harness."
    },
    secgraph: {
      badge: "Cybersecurity",
      title: "From Alert Fatigue to the Security Graph",
      summary:
        "AI hasn’t just accelerated software delivery—it has changed who builds software and how rapidly vulnerabilities are chained into exploits. Traditional siloed posture tools drown teams in isolated alerts without blast-radius context.",
      points: [
        "Context Over Volume: Correlate code, cloud configuration, workload exposure, and human/non-human identity inside a unified Cloud Security Graph.",
        "Surface Toxic Combinations: Collapse thousands of low-context alerts into the handful of live, exploitable attack paths that actually threaten critical assets.",
        "Code-to-Cloud Traceability: Trace live runtime exposure directly back to the Git repository, container image, or CI/CD pipeline so teams fix issues at the source.",
        "Machine-Speed Defense: Shift SecOps from manual ticket triage to automated, agentic investigation, patching workflows, and continuous verification."
      ],
      takeaway:
        "Defenders win when business, application, identity, and runtime context live in one graph."
    }
  };

  // Mobile nav toggle
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Insights category filter
  const filterButtons = document.querySelectorAll(".filter-btn");
  const frameworkCards = document.querySelectorAll(".framework-card");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      frameworkCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        if (filter === "all" || category === filter) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // Safe Framework Reader Modal
  const modal = document.getElementById("framework-modal");
  const modalContent = document.getElementById("modal-body");
  const modalClose = document.getElementById("modal-close");

  function closeModal() {
    if (modal) {
      modal.hidden = true;
      document.body.style.overflow = "";
    }
  }

  function openFramework(key) {
    const data = Object.prototype.hasOwnProperty.call(FRAMEWORKS, key)
      ? FRAMEWORKS[key]
      : null;
    if (!data || !modal || !modalContent) return;

    modalContent.replaceChildren();

    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = data.badge;
    modalContent.appendChild(badge);

    const title = document.createElement("h3");
    title.id = "modal-title";
    title.textContent = data.title;
    modalContent.appendChild(title);

    const summary = document.createElement("p");
    summary.textContent = data.summary;
    modalContent.appendChild(summary);

    const list = document.createElement("ul");
    list.className = "modal-list";
    data.points.forEach((pt) => {
      const li = document.createElement("li");
      li.textContent = pt;
      list.appendChild(li);
    });
    modalContent.appendChild(list);

    const note = document.createElement("p");
    const strong = document.createElement("strong");
    strong.textContent = "Core Principle: ";
    note.appendChild(strong);
    note.appendChild(document.createTextNode(data.takeaway));
    modalContent.appendChild(note);

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (modalClose) modalClose.focus();
  }

  document.querySelectorAll("[data-open-framework]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openFramework(btn.getAttribute("data-open-framework"));
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", closeModal);
  }
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // Safe Briefing Form Validation + mailto draft handoff (no backend secrets)
  const form = document.getElementById("briefing-form");
  const ALLOWED_TOPICS = new Set([
    "Executive Briefing",
    "AI & Security Architecture Review",
    "Fractional / Advisory Inquiry",
    "Transformation Strategy",
    "Board Advisory",
    "Speaking / Executive Workshop"
  ]);

  function setError(id, msg) {
    const el = document.getElementById(id);
    if (el) el.textContent = msg;
  }

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      setError("err-name", "");
      setError("err-email", "");
      setError("err-message", "");
      const status = document.getElementById("form-status");
      if (status) status.textContent = "";

      const name = (document.getElementById("name").value || "").trim();
      const email = (document.getElementById("email").value || "").trim();
      const org = (document.getElementById("org").value || "").trim();
      const topic = (document.getElementById("topic").value || "").trim();
      const message = (document.getElementById("message").value || "").trim();

      let valid = true;
      if (name.length < 2 || name.length > 100) {
        setError("err-name", "Please enter your name (2–100 characters).");
        valid = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160) {
        setError("err-email", "Please enter a valid work email address.");
        valid = false;
      }
      if (message.length < 15 || message.length > 1500) {
        setError("err-message", "Please share brief context (15–1,500 characters).");
        valid = false;
      }
      if (!ALLOWED_TOPICS.has(topic)) {
        valid = false;
      }

      if (!valid) return;

      const subject = "[" + topic + "] Inquiry from " + name;
      const bodyLines = [
        "Name: " + name,
        "Email: " + email,
        org ? "Organization / Role: " + org : "",
        "Topic: " + topic,
        "",
        message
      ].filter(Boolean);

      const mailto =
        "mailto:anirudh.srivastava@gmail.com" +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(bodyLines.join("\n"));

      if (status) {
        status.textContent =
          "Thanks—your email client is opening with a pre-filled briefing request. You can also connect directly on LinkedIn or X (@anirudhsriva).";
      }
      window.location.href = mailto;
    });
  }
})();
