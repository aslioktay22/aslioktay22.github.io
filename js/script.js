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