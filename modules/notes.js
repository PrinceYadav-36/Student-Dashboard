export function setupNotes(){

  const noteInput =
    document.getElementById(
      "noteInput"
    );

  const addNoteBtn =
    document.getElementById(
      "addNoteBtn"
    );

  const notesContainer =
    document.getElementById(
      "notesContainer"
    );


  let notes = [];

  function loadNotes(){

    const storedNotes =
      localStorage.getItem("notes");

    if(storedNotes){

      notes =
        JSON.parse(storedNotes);

      renderNotes();

    }

  }

  function saveNotes(){

    localStorage.setItem(
      "notes",
      JSON.stringify(notes)
    );

  }


  function renderNotes(){

    notesContainer.innerHTML = "";

    notes.forEach((note,index)=>{

      const noteCard =
        document.createElement("div");

      noteCard.classList.add(
        "note-card"
      );

      const noteText =
        document.createElement("p");

      noteText.textContent =
        note;

      const deleteBtn =
        document.createElement("button");

      deleteBtn.textContent =
        "Delete";

      deleteBtn.classList.add(
        "delete-note-btn"
      );

      deleteBtn.addEventListener(
        "click",
        ()=>{

          notes.splice(index,1);
          saveNotes();
          renderNotes();
        }
      );

      noteCard.appendChild(
        noteText
      );

      noteCard.appendChild(
        deleteBtn
      );

      notesContainer.appendChild(
        noteCard
      );

    });

  }

  function addNote(){

    const noteText =
      noteInput.value.trim();

    if(noteText === "") return;

    notes.push(noteText);

    saveNotes();

    renderNotes();

    noteInput.value = "";

  }

  addNoteBtn.addEventListener(
    "click",
    addNote
  );

  loadNotes();

}