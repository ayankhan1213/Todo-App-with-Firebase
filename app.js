const firebaseConfig = {
    apiKey: "AIzaSyA2zinOmyKePEhg1TUsrrn1WKJ91iqrY0o",
    authDomain: "todo-app-e4f9c.firebaseapp.com",
    projectId: "todo-app-e4f9c",
    storageBucket: "todo-app-e4f9c.firebasestorage.app",
    messagingSenderId: "725787820300",
    appId: "1:725787820300:web:466dd169d2786c3b2a0929",
    measurementId: "G-CD3TV26E10"
};

firebase.initializeApp(firebaseConfig);


let input = document.querySelector("#input")
let button = document.querySelector("#btn")
let unorder = document.querySelector("#unorderList")


firebase.database().ref('todos').on('child_added', function (da) {
    let li = document.createElement("li")
    li.innerHTML = `<span class="todoText"> ${da.val().value} </span>
                    <div><button id = '${da.val().key}' onclick="edit(this)"><i class="ri-pencil-fill"></i></button>
                    <button id = '${da.val().key}' onclick= "del(this)"><i class="ri-close-large-line"></i></button></div>`
    unorder.appendChild(li)
    input.value = ""    

})

function addTodo() {
    if (input.value.trim() === "") {
        alert(`Please Enter the Todo`)
        return
    }
    let key = firebase.database().ref('todos').push().key
    let obj = {
        value: input.value,
        key: key
    }
    firebase.database().ref('todos').child(key).set(obj)
}

button.addEventListener("click", addTodo)
input.addEventListener("keypress", (evt) => {
    if (evt.key === "Enter") {
        evt.preventDefault()
        addTodo()
    }
})

function del(t) {
    firebase.database().ref('todos').child(t.id).remove() 
    t.parentElement.parentElement.remove()
}


function edit(th) {    
    let span = th.closest("li").querySelector("span")
    let oldText = span.textContent
    let newText = prompt("Edit the Todo", `${oldText}`)
    let ob = {
        value : newText,
        key : th.id
    }
    firebase.database().ref('todos').child(th.id).set(ob)    
    if (newText !== null && newText.trim() !== "") {
        span.textContent = newText
    }
}


unorder.addEventListener("click", function (e) {
    if (e.target.classList.contains("todoText")) {
        e.target.classList.toggle("completed");
    }
});



