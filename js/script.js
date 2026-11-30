/* ==========================================
   LEAVE A NOTE FORM
   Sends the note with Web3Forms without leaving
   the page, then shows the "MESSAGE RECEIVED" screen.
   ========================================== */
const noteForm = document.getElementById("note-form");

if (noteForm) {
  const statusText = document.getElementById("form-status");
  const sentScreen = document.getElementById("note-sent");
  const sendAgain = document.getElementById("send-another");
  const sendButton = noteForm.querySelector("button[type='submit']");

  noteForm.addEventListener("submit", async (event) => {
    event.preventDefault();  // stay on this page

    sendButton.disabled = true;
    statusText.textContent = "Sending…";

    try {
      const response = await fetch(noteForm.action, {
        method: "POST",
        body: new FormData(noteForm),
        headers: { Accept: "application/json" }
      });
      const result = await response.json();

      if (result.success) {
        noteForm.reset();
        noteForm.hidden = true;
        sentScreen.hidden = false;
        statusText.textContent = "";
      } else {
        statusText.textContent = "Something went wrong. Please try again!";
      }
    } catch (error) {
      statusText.textContent = "Couldn't connect. Check your internet and try again!";
    }

    sendButton.disabled = false;
  });

  // "SEND ANOTHER" brings the form back
  sendAgain.addEventListener("click", () => {
    sentScreen.hidden = true;
    noteForm.hidden = false;
  });
}

/* ==========================================
   GALLERY: click a picture to see it bigger
   ========================================== */
const lightbox = document.getElementById("lightbox");

if (lightbox) {
  const bigImg = document.getElementById("lightbox-img");
  const bigCaption = document.getElementById("lightbox-caption");

  document.querySelectorAll(".gallery-open").forEach((button) => {
    button.addEventListener("click", () => {
      const img = button.querySelector("img");
      const caption = button.closest("figure").querySelector("figcaption");

      bigImg.src = img.src;
      bigImg.alt = img.alt;
      bigCaption.textContent = caption ? caption.textContent : "";
      lightbox.showModal();
    });
  });

  // close with the ✕ button
  lightbox.querySelector(".lightbox-close").addEventListener("click", () => {
    lightbox.close();
  });

  // close by clicking the dark area around the picture
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      lightbox.close();
    }
  });
  // (the Esc key closes it automatically)
}