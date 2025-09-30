const { Sequelize } = require('sequelize');//从sequelize库导入Sequelize类
const sequelize = new Sequelize('traveldb_demo', 'root', '123456', {
  host: 'localhost',
  dialect: 'mysql',
  port: 3306
});

//测试数据库连接
sequelize.authenticate()
  .then(() => {
    console.log('数据库连接成功'); 
    })
    .catch(err => {
        console.error('数据库连接失败', err);
    }); 