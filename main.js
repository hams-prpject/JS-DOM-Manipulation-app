const list = document.getElementById('students-list');

//  01 & 02: createElement + appendChild --> add in end
function addStudent() {
    let liEl = document.createElement('li');
    liEl.textContent = `احمد جديد`
    liEl.id = 'student 3'
    liEl.classList.add("c1", "c2")
    list.appendChild(liEl)

}

//  03: insertBefore -->  add in befer el
function addPriorityStudent() {
    const SaraEl = document.querySelector("#student-2")
    const newEl = document.createElement("h3");
    newEl.textContent = "head 333";
    newEl.id = 'student-md'
    newEl.style.color = "red"
    list.insertBefore(newEl, SaraEl)

}
//  04: remove --> remove element
function removeLastStudent() {
    list.lastElementChild.remove()

}


//  05: replaceWith --> old replace new el
function replaceStudent() {
    const oldEl = document.querySelector("#student-1");
    const newEl = document.createElement('u');
    newEl.textContent = 'nnnnnnnn'

    oldEl.replaceWith(newEl);



}

//  06: cloneNode --> copy parent and all childern
function cloneList() {
    const copyEl = document.querySelector("#clones-container")

    const duplicatedList = list.cloneNode(true);

    // copyEl.appendChild(duplicatedList)
    copyEl.append(duplicatedList)
    // copyEl.append("asdasdasd")


}

