// CRUD
// Create-POST
// READ-GET
// Update-PUT/PATCH
// Delete-DELETE

const list = document.querySelector('#users-list')

fetch('https://api.directual.com/good/api/v5/data/users/users?appID=915fbaa5-e1a4-462e-a65f-c542da414356&sessionID=', {
    method: 'GET',
    headers: {
        'Content-Type': 'application/json',
    },
})
    .then((res) => res.json())
    .then((data) => {
        list.innerHTML = ''
        console.log(data.payload);
        data.payload.forEach((user) => {
            list.innerHTML += `
        <div>
          <h3>${user.name}</h3>
          <p>${user.position}</p>
          <img src="${user.avatar}" width="100">
        </div>
      `
        })
    })

function createUser() {
    fetch('https://api.directual.com/good/api/v5/data/users/users?appID=915fbaa5-e1a4-462e-a65f-c542da414356&sessionID=', {
        method: 'POST',
        body: JSON.stringify({
            name: 'Мария',
            position: 'Дизайнер',
            avatar: 'https://flaticon.com',
        }),
        headers: {
            'Content-Type': 'application/json',
        },
    })
        .then((res) => res.json())
        .then((data) => console.log(data))
}


function updateUser() {
    fetch('https://api.directual.com/good/api/v5/data/users/users?appID=915fbaa5-e1a4-462e-a65f-c542da414356&sessionID=', {
        method: 'POST',
        body: JSON.stringify({
            id: '...',
            name: 'Алексей',
            position: 'Тестировщик',
            avatar: 'https://flaticon.com',
        }),
        headers: {
            'Content-Type': 'application/json',
        },
    })
        .then((res) => res.json())
        .then((data) => console.log(data))
}

function deleteUser(id) {
  fetch('https://api.directual.com/good/api/v5/data/users/users?appID=915fbaa5-e1a4-462e-a65f-c542da414356&sessionID=', {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
    },
  })
    .then((res) => res.json())
    .then((data) => console.log(data))
}