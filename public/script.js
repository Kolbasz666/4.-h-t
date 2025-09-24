function reg() {
    const request = new XMLHttpRequest()
    request.open("POST", "/reg")
    request.setRequestHeader("Content-type", "Application/json")
    request.send(JSON.stringify({
        username: usernameInput.value,
        password: passwordInput.value
    }))
    request.onreadystatechange = () => {
        if (request.readyState == XMLHttpRequest.DONE) {
            const response = JSON.parse(request.response)
            alert(response.message)
        }
    }
}
function login() {
    const request = new XMLHttpRequest()
    request.open("POST", "/login")
    request.setRequestHeader("Content-type", "Application/json")
    request.send(JSON.stringify({
        username: usernameInput.value,
        password: passwordInput.value
    }))
    request.onreadystatechange = () => {
        if (request.readyState == XMLHttpRequest.DONE) {
            const response = JSON.parse(request.response)
            alert(response.message)
            sessionStorage.setItem('token', response.token)
        }
    }
}
//let hitelesitoAdat
function titok() {
    const request = new XMLHttpRequest()
    request.open("GET", "/titok")
    request.setRequestHeader("authorization", sessionStorage.getItem("token"))
    request.send()
    request.onreadystatechange = () => {
        if (request.readyState == XMLHttpRequest.DONE) {
            const response = JSON.parse(request.response)
            console.log(response)
        }
    }
}
function biztonsag() {
    const request = new XMLHttpRequest()
    request.open("GET", "/adat")
    request.setRequestHeader("authorization", sessionStorage.getItem("token"))
    request.send()
    request.onreadystatechange = () => {
        if (request.readyState == XMLHttpRequest.DONE) {
            const response = JSON.parse(request.response)
            console.log(response)
        }
    }
}

async function createSubject(){
    const request = await fetch("/subject", {
        method: "POST",
        headers: {
            authorization: sessionStorage.getItem("token"),
            "Content-Type": "application/json"
        },
        body: JSON.stringify({'name':subjectInput.value})
    })
    console.log(request);
    
    const response = await request.json()
    console.log(response);
}

async function getSubjects(){
    const response = await fetch("/subject")
    const result = await response.json()
    subjectList.style.lineHeight = "1.8"
    for (let item of result) {
        console.log(item)
        const li = document.createElement("li")
        const deletButton = document.createElement("button")

        li.textContent = `id: ${item.id}, tantárgy neve: ${item.name}`

        li.appendChild(deletButton)
        subjectList.appendChild(li)

        deletButton.innerText = "Törlés"
        deletButton.style.marginLeft = "15px"

        deletButton.addEventListener("click", () => {
            li.remove()
            fetch("/subject/"+item.id,{
                method: "DELETE",
                headers: {
                    "authorization": sessionStorage.getItem("token")
                }
            })
        })
    }

}

async function getUsers() {
    const response = await fetch("/user")
    const result = await response.json()
    userList.style.lineHeight = "1.8"
    for (let item of result) {
        console.log(item)
        const li = document.createElement("li")
        const deletButton = document.createElement("button")

        li.textContent = `id: ${item.id}, felhasználónév: ${item.username}`

        li.appendChild(deletButton)
        userList.appendChild(li)

        deletButton.innerText = "Törlés"
        deletButton.style.marginLeft = "15px"

        deletButton.addEventListener("click", () => {
            li.remove()
            fetch("/user/"+item.id,{
                method: "DELETE",
                headers: {
                    "authorization": sessionStorage.getItem("token")
                }
            })
        })
    }
}
getUsers()
getSubjects()