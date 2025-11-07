//let ptagcall= document.getElementById("firstone");
//ptagcall.innerHTML = ptagcall.innerHTML+ "firstone- lorem ipuhghddsum";

//let myname = prompt("enter ur name");
//let ptagcall = document.getElementById("namepass");
//ptagcall.innerHTML += myname;

//let formtag = document.getElementById("formtag");
//let myname = document.getElementById("myname");
//let displaydiv = document.getElementById("displaydiv");

//formtag.addEventListener("submit",function submitfunction(e)
//{
//e.preventDefault();
//console.log(myname.value);
//displaydiv.innerHTML += myname.value;
//})

//let formtag1 = document.getElementById("formtag1");
//let myage = document.getElementById("myage");
//let displaydiv1 = document.getElementById("displaydiv1");

//formtag.addEventListener("submit1",function submitfunction(e)
//{
//e.preventDefault();
//console.log(myage.value);
//displaydiv1.innerHTML += myage.value;
//})
 // let formtagcall = document.getElementById("formtag");
 // let mynamecall = document.getElementById("myname");
 // 
 // e.preventDefault();
 // let newdivcreate = document.createElement("div");
 // displaydivcall.appendChild(newdivcreate);

 // let mynameinputtag = document.createElement("input");
 // mynameinputtag.value = mynamecall.value;
 // mynameinputtag.setAttribute("readonly","readonly");
 // newdivcreate.appendChild(mynameinputtag);

 // let editbuttoncreate = document.createElement("button");
 // editbuttoncreate.innerHTML = "Edit";
 // newdivcreate.appendChild(editbuttoncreate);

 // editbuttoncreate.addEventListener("click",function editfunction() {
 // mynameinputtag.removeAttribute("readonly","readonly");
 // })
 // let savebuttoncreate = document.createElement("button");
 // savebuttoncreate.innerHTML = "Save";
 // newdivcreate.appendChild(savebuttoncreate);

 // savebuttoncreate.addEventListener("click",function savefunction() {
 // mynameinputtag.setAttribute("readonly","readonly");

 // })

 // let deletebuttoncreate = document.createElement("button");
 // deletebuttoncreate.innerHTML = "Delete";
 // newdivcreate.appendChild(deletebuttoncreate);

 // deletebuttoncreate.addEventListener("click",function deletefunction() {
 // newdivcreate.style.display= "none";

 // })
 // })

let formtagcall = document.getElementById("formtag");
let mynamecall = document.getElementById("myname");
let myagecall = document.getElementById("myage");
let displaydivcall = document.getElementById("displaydiv");

formtagcall.addEventListener("submit", function submitfunction(e)
{
    e.preventDefault();

    let newdivcreate = document.createElement("div");
    displaydivcall.appendChild(newdivcreate);


    let mynameinputtag = document.createElement("input");
    mynameinputtag.value = mynamecall.value;
    mynameinputtag.setAttribute("readonly","readonly");
    newdivcreate.appendChild(mynameinputtag);

   
    let myageinputtag = document.createElement("input");
    myageinputtag.value = myagecall.value;
    myageinputtag.setAttribute("readonly","readonly");
    newdivcreate.appendChild(myageinputtag);

   
    let editbuttoncreate = document.createElement("button");
    editbuttoncreate.innerHTML = "Edit";
    newdivcreate.appendChild(editbuttoncreate);

    editbuttoncreate.addEventListener("click", function editfunction() {
        mynameinputtag.removeAttribute("readonly","readonly");
        myageinputtag.removeAttribute("readonly","readonly");
    })


    let savebuttoncreate = document.createElement("button");
    savebuttoncreate.innerHTML = "Save";
    newdivcreate.appendChild(savebuttoncreate);

    savebuttoncreate.addEventListener("click", function savefunction() {
        mynameinputtag.setAttribute("readonly","readonly");
        myageinputtag.setAttribute("readonly","readonly");
    })

    
    let deletebuttoncreate = document.createElement("button");
    deletebuttoncreate.innerHTML = "Delete";
    newdivcreate.appendChild(deletebuttoncreate);

    deletebuttoncreate.addEventListener("click", function deletefunction() {
        newdivcreate.style.display = "none";
    })
})

