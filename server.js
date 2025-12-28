const express = require('express');
const router = require('./router');
const cors = require('cors');
// 创建一个web server
const app = express();

app.use(express.json());
// 一定要在路由配置之前解决跨域问题
app.use(cors());

app.use(router)

const PORT = 8080;
app.listen(PORT,function(){
    console.log(`Server is running on http://localhost:${PORT}`);
})

