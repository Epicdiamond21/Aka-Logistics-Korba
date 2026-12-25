(() => {
  const LIB_URL = "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js";

  function loadCaptureLibrary() {
    if (window.html2canvas) return Promise.resolve(window.html2canvas);
    if (window.__akaHtml2CanvasPromise) return window.__akaHtml2CanvasPromise;
    window.__akaHtml2CanvasPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = LIB_URL;
      script.onload = () => window.html2canvas ? resolve(window.html2canvas) : reject(new Error("Image library unavailable"));
      script.onerror = () => reject(new Error("Could not load image library"));
      document.head.appendChild(script);
    });
    return window.__akaHtml2CanvasPromise;
  }

  function addSummaryControls() {
    const wrap = document.querySelector("#res .dos-wrap");
    if (!wrap || wrap.dataset.controlsAdded === "1") return;
    wrap.dataset.controlsAdded = "1";

    const actions = document.createElement("div");
    actions.id = "dosSummaryActions";
    actions.style.cssText = "display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end;margin:0 0 16px";
    actions.innerHTML = '<button type="button" id="dosBackBtn" style="background:#475569;color:#fff;border:0;border-radius:8px;padding:10px 15px;font-weight:700;cursor:pointer">← Back to Dashboard</button><button type="button" id="dosDownloadBtn" style="background:#2563eb;color:#fff;border:0;border-radius:8px;padding:10px 15px;font-weight:700;cursor:pointer">⬇ Download Summary Image</button>';
    wrap.prepend(actions);

    document.getElementById("dosBackBtn").addEventListener("click", () => {
      window.location.href = window.location.pathname;
    });

    document.getElementById("dosDownloadBtn").addEventListener("click", async () => {
      const button = document.getElementById("dosDownloadBtn");
      const original = button.textContent;
      button.disabled = true;
      button.textContent = "Preparing PNG...";
      let staging;
      try {
        const capture = await loadCaptureLibrary();
        if (document.fonts && document.fonts.ready) await document.fonts.ready;

        staging = document.createElement("div");
        staging.style.cssText = "position:fixed;left:-20000px;top:0;width:1500px;z-index:-1;background:#f7f9fc;padding:24px;box-sizing:border-box";
        const clone = wrap.cloneNode(true);
        clone.dataset.controlsAdded = "1";
        clone.style.cssText += ";width:100%;max-width:none;margin:0;padding:0;background:#f7f9fc;box-sizing:border-box;overflow:visible";
        clone.querySelector("#dosSummaryActions")?.remove();

        // Keep the complete summary content visible in the exported image.
        clone.querySelectorAll("*").forEach(el => {
          if (el.style) {
            el.style.maxHeight = "none";
            el.style.overflow = "visible";
            el.style.position = el.style.position === "sticky" ? "static" : el.style.position;
          }
        });
        staging.appendChild(clone);
        document.body.appendChild(staging);

        const canvas = await capture(clone, {
          backgroundColor: "#f7f9fc",
          scale: 2,
          useCORS: true,
          allowTaint: false,
          logging: false,
          width: 1500,
          windowWidth: 1500,
          scrollX: 0,
          scrollY: 0
        });

        const blob = await new Promise((resolve, reject) => {
          canvas.toBlob(file => file ? resolve(file) : reject(new Error("PNG conversion failed")), "image/png");
        });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "AKA_Logistics_DO_Summary.png";
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 3000);
      } catch (error) {
        console.error("DO Summary PNG export:", error);
        alert("PNG download nahi ho paya. Internet connection check karke dobara try karein.");
      } finally {
        if (staging) staging.remove();
        button.disabled = false;
        button.textContent = original;
      }
    });
  }

  const observer = new MutationObserver(() => {
    if (document.body.classList.contains("dos-only")) addSummaryControls();
  });
  observer.observe(document.documentElement, {childList:true,subtree:true,attributes:true,attributeFilter:["class"]});
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addSummaryControls);
  } else {
    addSummaryControls();
  }
})();