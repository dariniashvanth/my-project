let displaydata = document.getElementById("displaydata");
let httpcreate = new XMLHttpRequest();
httpcreate.open("GET","notepadfile.txt");
httpcreate.onload = function datadisplay () {
    const urldata = this.responseText;
    const sidequoteremove = JSON.parse(urldata)
    displaydata.innerHTML =`<h2>${sidequoteremove.myname}</h2><h2>${sidequoteremove.myage}</h2>`;
}
httpcreate.send()

