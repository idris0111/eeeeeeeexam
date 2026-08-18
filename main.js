let tablebody = document.querySelector('.tablebody')

let api = 'https://6a83e7e153754283b0b7cc82.mockapi.io/javacript'

let infoDialog = document.querySelector(".infoDialog")
let avatarInfo = document.querySelector(".avatarInfo")
let nameInfo = document.querySelector(".nameInfo")
let ageInfo = document.querySelector(".ageInfo")
let emailInfo = document.querySelector(".emailInfo")
let jobInfo = document.querySelector(".jobInfo")
let statusInfo = document.querySelector(".statusInfo")
let infoclose = document.querySelector(".infoclose")

infoclose.onclick = () => {
    infoDialog.close()
}

async function deleteUser(id) {
    try {
        await fetch(`${api}/${id}`, {
            method: 'DELETE'
        })
        get()
    } catch (error) {
        console.log(error);
    }
}


async function get() {
    try {
        let res = await fetch(api)
        let data = await res.json()
        getUsers(data)
    } catch (error) {
        console.log(error);
    }
}

get()

function getUsers(data) {
    tablebody.innerHTML = ''
    data.forEach((elem) => {
        let row = document.createElement("tr")
        
        let avatarUser =  document.createElement("img")
        avatarUser.src = elem.avatar
        
        let avatarUsertd = document.createElement("td")
        avatarUsertd.append(avatarUser)
        
        let nameUser = document.createElement("td")
        nameUser.innerHTML = elem.name

        let ageUser = document.createElement("td")
        ageUser.innerHTML = elem.age
        
        let emailUser = document.createElement("td")
        emailUser.innerHTML = elem.email
        
        let jobUser = document.createElement("td")
        jobUser.innerHTML = elem.job
        
        let statusUser = document.createElement("p")
        elem.status ? statusUser.innerHTML = "Active" : statusUser.innerHTML = "InActive"
        
        let statusUsertd = document.createElement("td")
        statusUsertd.append(statusUser)
        
        let actions = document.createElement("div")
        actions.classList.add("actions")
        
        let info = document.createElement("button")
        info.innerHTML = "info"
        info.onclick = () => {
            infoDialog.showModal()
            avatarInfo.innerHTML = elem.avatar
            nameInfo.innerHTML = elem.name
            ageInfo.innerHTML = elem.age
            emailInfo.innerHTML = elem.email
            jobInfo.innerHTML = elem.job
            statusInfo.innerHTML = elem.status
        }


        let delet = document.createElement("button")
        delet.innerHTML = "delete"
        delet.onclick = () => {
            deleteUser(elem.id)
        }
        
        let edit =  document.createElement("button")
        edit.innerHTML = "eddit"
        edit.onclick = () => {
            {
            idx = elem.id
            editForm.image.value = elem.avatar
            editForm.name.value = elem.name
            editForm.age.value = elem.age
            editForm.email.value = elem.email
            editForm.job.value = elem.job
            editForm.status.value = elem.status
            editDialog.showModal()
        }
        }
        
        let actionstd = document.createElement("td")
        
        actions.append(info, delet, edit)
        actionstd.append(actions)
        row.append(avatarUsertd, nameUser, ageUser, emailUser, jobUser, statusUsertd, actionstd)
        tablebody.append(row)
    })
}

let btnAdd = document.querySelector('.btnAdd')
let addDialog = document.querySelector('.addDialog')
let addForm = document.querySelector('.addForm')
let closebtnadd = document.querySelector('.closebtnadd')

let editDialog = document.querySelector('.editDialog')
let editForm = document.querySelector('.editForm')
let btnClose = document.querySelector(".btnClose")

let search = document.querySelector('.search')
let sort = document.querySelector('.sort')
let status = document.querySelector('.status')

let prev = document.querySelector('.prev')
let next = document.querySelector('.next')
let innerPage = document.querySelector('.innerPage')

let page = 1
let limit = 5

innerPage.innerHTML = page

get()

btnClose.onclick = () => {
    editDialog.close()
}

closebtnadd.onclick = () => {
    addDialog.close()
}
async function addUser(newUser) {
    try {
        await fetch(api, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newUser)
        })
        get()
    } catch (error) {
        console.log(error);
    }
}

async function editUser(upUser) {
    try {
        await fetch(`${api}/${idx}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(upUser)
        })
        get()
    } catch (error) {
        console.log(error);
    }
}

btnAdd.onclick = () => {
    addDialog.showModal()
}

addForm.onsubmit = (e) => {
    e.preventDefault()

    let newUser = {
        id: Date.now(),
        avatar: addForm.image.value,
        age: addForm.age.value,
        job: addForm.job.value,
        name: addForm['name'].value,
        email: e.target.email.value,
        status: e.target.status.value == 'true'
    }

    addDialog.close()
    addUser(newUser)
    addForm.reset()
}

editForm.onsubmit = (e) => {
    e.preventDefault()

    let upUser = {
        id: idx,
        avatar: e.target.image.value,
        name: e.target.name.value,
        age: e.target.age.value,
        email: e.target.email.value,
        job: e.target.job.value,
        status: e.target.status.value == 'true'
    }

    editUser(upUser)
    editDialog.close()
    editForm.reset()
}

let idx = null
