(() => {
  function addSummaryControls() {
    const wrap = document.querySelector("#res .dos-wrap");
    if (!wrap || wrap.dataset.controlsAdded === "1") return;
    wrap.dataset.controlsAdded = "1";

    const actions = document.createElement("div");
    actions.style.cssText = "display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end;margin:0 0 16px";
    actions.innerHTML = '<button type="button" id="dosBackBtn" style="background:#475569;color:#fff;border:0;border-radius:8px;padding:10px 15px;font-weight:700;cursor:pointer">← Back to Dashboard</button><button type="button" id="dosDownloadBtn" style="background:#2563eb;color:#fff;border:0;border-radius:8px;padding:10px 15px;font-weight:700;cursor:pointer">⬇ Download Summary Image</button>';
    wrap.prepend(actions);

    document.getElementById("dosBackBtn").addEventListener("click", () => {
      // Reload this dashboard page so all dashboard controls and sections return cleanly.
      window.location.href = window.location.pathname;
    });

    document.getElementById("dosDownloadBtn").addEventListener("click", () => {
      const button = document.getElementById("dosDownloadBtn");
      button.disabled = true;
      button.textContent = "Preparing image...";
      const clone = wrap.cloneNode(true);
      clone.style.cssText += ";width:1500px;max-width:none;margin:0;padding:28px;background:#f7f9fc;box-sizing:border-box";
      clone.querySelectorAll("#dosBackBtn,#dosDownloadBtn").forEach(el => el.remove());
      const holder = document.createElement("div");
      holder.style.cssText = "position:fixed;left:-20000px;top:0;width:1500px;background:#f7f9fc;z-index:-1";
      holder.appendChild(clone);
      document.body.appendChild(holder);
      const height = Math.max(600, clone.scrollHeight + 40);
      const serialized = new XMLSerializer().serializeToString(clone);
      const svg = '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xhtml="http://www.w3.org/1999/xhtml" width="1500" height="' + height + '"><foreignObject x="0" y="0" width="1500" height="' + height + '">' + serialized + '</foreignObject></svg>';
      const blob = new Blob([svg], {type:"image/svg+xml;charset=utf-8"});
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        try {
          const canvas = document.createElement("canvas");
          canvas.width = 3000;
          canvas.height = height * 2;
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          canvas.toBlob(file => {
            holder.remove();
            URL.revokeObjectURL(url);
            button.disabled = false;
            button.textContent = "⬇ Download Summary Image";
            if (!file) { alert("Image export failed. Please try again."); return; }
            const a = document.createElement("a");
            a.href = URL.createObjectURL(file);
            a.download = "AKA_Logistics_DO_Summary.png";
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(a.href), 1500);
          }, "image/png");
        } catch (err) {
          holder.remove(); URL.revokeObjectURL(url);
          button.disabled = false; button.textContent = "⬇ Download Summary Image";
          alert("Image export failed. Please try again.");
        }
      };
      img.onerror = () => {
        holder.remove(); URL.revokeObjectURL(url);
        button.disabled = false; button.textContent = "⬇ Download Summary Image";
        alert("Could not create the summary image in this browser. Please try Chrome again.");
      };
      img.src = url;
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