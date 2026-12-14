const certificateDialog = document.querySelector(".jk-certificate-dialog");

        if (certificateDialog) {
            const certificateTitle = certificateDialog.querySelector("#jk-certificate-dialog-title");
            const certificatePreview = certificateDialog.querySelector(".jk-certificate-preview");
            const certificatePreviewFallback = certificateDialog.querySelector(".jk-certificate-preview-fallback");
            const certificateDownload = certificateDialog.querySelector(".jk-certificate-download");
            const certificateOpen = certificateDialog.querySelector(".jk-certificate-open");

            document.querySelectorAll(".jk-certificate-card").forEach((card) => {
                card.addEventListener("click", () => {
                    const source = card.dataset.certificateSrc;
                    const thumbnail = card.querySelector(".jk-certificate-thumbnail img");
                    certificateTitle.textContent = card.dataset.certificateTitle;
                    certificatePreviewFallback.src = thumbnail ? thumbnail.src : "";
                    certificatePreviewFallback.alt = card.dataset.certificateTitle;
                    certificatePreview.src = `${source}#toolbar=0&navpanes=0&view=FitH`;
                    certificateDownload.href = source;
                    certificateDownload.download = card.dataset.downloadName;
                    certificateOpen.href = source;
                    if (typeof certificateDialog.showModal === "function") {
                        if (!certificateDialog.open) certificateDialog.showModal();
                    } else {
                        certificateDialog.setAttribute("open", "");
                    }
                });
            });

            certificateDialog.querySelector(".jk-certificate-close").addEventListener("click", () => {
                certificateDialog.close();
            });

            certificateDialog.addEventListener("click", (event) => {
                if (event.target === certificateDialog) {
                    certificateDialog.close();
                }
            });

            certificateDialog.addEventListener("close", () => {
                certificatePreview.removeAttribute("src");
                certificatePreviewFallback.removeAttribute("src");
            });
        }
