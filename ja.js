let studentform = document.getElementById("studentform");
let studentname = document.getElementById("studentname");
let studentmarks = document.getElementById("studentmarks");
let studentdisplay = document.getElementById("studentdisplay");

studentform.addEventListener("submit", function(e) {
  e.preventDefault();

  let newdiv = document.createElement("div");
  studentdisplay.appendChild(newdiv);

  let nameinput = document.createElement("input");
  nameinput.value = studentname.value;
  nameinput.setAttribute("readonly", "readonly");
  newdiv.appendChild(nameinput);

  let marksinput = document.createElement("input");
  marksinput.type = "number";
  marksinput.value = studentmarks.value;
  marksinput.setAttribute("readonly", "readonly");
  newdiv.appendChild(marksinput);

  let resultspan = document.createElement("span");
  if (marksinput.value >= 40) {
    resultspan.innerHTML = " Pass ✅";
    resultspan.style.color = "green";
  } else {
    resultspan.innerHTML = " Fail ❌";
    resultspan.style.color = "red";
  }
  newdiv.appendChild(resultspan);

  let editbutton = document.createElement("button");
  editbutton.innerHTML = "Edit";
  newdiv.appendChild(editbutton);

  editbutton.addEventListener("click", function() {
    marksinput.removeAttribute("readonly");
  });

  let savebutton = document.createElement("button");
  savebutton.innerHTML = "Save";
  newdiv.appendChild(savebutton);

  savebutton.addEventListener("click", function() {
    marksinput.setAttribute("readonly", "readonly");
    if (marksinput.value >= 40) {
      resultspan.innerHTML = " Pass ✅";
      resultspan.style.color = "green";
    } else {
      resultspan.innerHTML = " Fail ❌";
      resultspan.style.color = "red";
    }
  });

  let deletebutton = document.createElement("button");
  deletebutton.innerHTML = "Delete";
  newdiv.appendChild(deletebutton);

  deletebutton.addEventListener("click", function() {
    newdiv.remove();
  });

  studentname.value = "";
  studentmarks.value = "";
});
