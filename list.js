function clearUserList(){
    const userListEl = document.getElementById('user_list');
    while(userListEl.firstChild){
        userListEl.removeChild(userListEl.firstChild);
    }
}


function appendUsers(users){
    users.forEach(function(user){
        const li = document.createElement('li');
        li.innerHTML = `${user.name} ${user.age}`;
        // create delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.addEventListener('click',function(){
            deleteUserById(user.id);
        });

        li.appendChild(deleteBtn);

        const userListEl = document.getElementById('user_list');
        userListEl.appendChild(li);
    })
}




function getList() {
    console.log('getList is fired')
    const url = 'http://localhost:8080/users';
    axios.get(url)
    .then(function(res){
        console.log('res',res);
        const users = res.data.data;
        clearUserList();
        appendUsers(users);
    })
    .catch(function(err){
        console.error('Error fetching user list',err);
    })
}

function postUser(){
    console.log('PostUser is fired')
    const url = 'http://localhost:8080/users';
    const nameInput = document.getElementById('username');
    const ageInput = document.getElementById('age');
    if(!nameInput.value || !ageInput.value){
        alert('Name and age are required');
        return;
    }
    const newUser = {
        name: nameInput.value,
        age: ageInput.value
    };
    axios.post(url, newUser)
    .then(function(res){
        console.log('res',res);
        getList();
    })
    .catch(function(err){
        console.error('Error posting user',err);
    })
}

function deleteList(){
    console.log('deleteList is fired')
    const url = 'http://localhost:8080/users';
    axios.delete(url)
    .then(function(){
        getList();
    })
    .catch(function(err){
        console.error('Error deleting user list',err);   
    })  
}

function deleteUserById(userId){
    console.log('deleteUserById is fired',userId)
    const url = `http://localhost:8080/users/${userId}`;
    axios.delete(url)
    .then(function(){
        getList();
    })
    .catch(function(err){
        console.error(`Error deleting user with ID ${userId}`,err);   
    })
}