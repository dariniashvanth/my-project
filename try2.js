const noteInput = document.getElementById("noteInput");
const saveBtn = document.getElementById("saveBtn");
const deleteBtn = document.getElementById("deleteBtn");
const notesContainer = document.getElementById("notesContainer");

let notes = [];
let editIndex = null; // track which note is being edited

// Render notes function
function renderNotes() {
  notesContainer.innerHTML = "";
  notes.forEach((note, index) => {
    const card = document.createElement("div");
    card.className = "note-card";

    const textDiv = document.createElement("div");
    textDiv.className = "text";
    textDiv.textContent = note;

    // Delete button
    const deleteIcon = document.createElement("button");
    deleteIcon.innerHTML = "🗑️";
    deleteIcon.title = "Delete Note";
    deleteIcon.addEventListener("click", () => {
      notes.splice(index, 1);
      renderNotes();
    });

    // Edit button
    const editIcon = document.createElement("button");
    editIcon.innerHTML = "✏️";
    editIcon.title = "Edit Note";
    editIcon.addEventListener("click", () => {
      noteInput.value = note; // put note in textarea
      editIndex = index; // mark index for saving
    });

    card.appendChild(textDiv);
    card.appendChild(editIcon);
    card.appendChild(deleteIcon);
    notesContainer.appendChild(card);
  });
}

// Save note function
saveBtn.addEventListener("click", () => {
  const text = noteInput.value.trim();
  if (text === "") {
    alert("Please type something before saving.");
    return;
  }

  if (editIndex !== null) {
    // Editing existing note
    notes[editIndex] = text;
    editIndex = null; // reset
  } else {
    // New note
    notes.push(text);
  }

  noteInput.value = "";
  renderNotes();
});

// Clear input
deleteBtn.addEventListener("click", () => {
  noteInput.value = "";
  editIndex = null; // reset edit state
});
