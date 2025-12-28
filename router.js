let users = [
    { id: 1, name: 'Ben', age: 20 },
    { id: 2, name: 'John', age: 30 },
    { id: 3, name: 'Chris', age: 40 },
    { id: 4, name: 'Jane', age: 60 },
];

const express = require('express');
// 创建一个路由容器
const router = express.Router();

// calculate the next available user ID
function getNextUserId(users){
    const userIds = users.map(function(user){
        return user.id;
    });
    return Math.max(...userIds, -1) + 1;
}
// GET fetch all users
router.get('/users',function(req,res){
    res.status(200).json({
        status: 'success',
        message: 'Retrieved users successfully',
        data:users
    })
})
// POST add a new user
router.post('/users',function(req,res){
    const newUser = req.body;
    if(!newUser.name || !newUser.age){
        return  res.status(400).json({
            status: 'error',
            message: 'Name and age are required'
        })
    }
    console.log('user',newUser);
    const newId = getNextUserId(users);
    let obj = {id:newId, name:newUser.name, age:newUser.age};
    users.push(obj);
    res.status(200).json({
        status: 'success',
        message: 'User added successfully',
        data: users
    })
})


// DELETE all users
router.delete('/users',function(req,res){
    users = [];
    res.status(204).send();
})


// DELETE remove a user by ID
router.delete('/users/:id',function(req,res){
    const userIdtoDelete = parseInt(req.params.id);
    const initialUserCount = users.length;
    users = users.filter(function(user){
        return user.id !== userIdtoDelete;
    });
    if(users.length === initialUserCount ){
        return res.status(404).json({
            status: 'error',
            message: 'User not found'
        })

    }
    res.status(200).json({
        status: 'success',
        message: `User with id ${userIdtoDelete} deleted successfully`,
        data: users
    })

})
module.exports = router;

