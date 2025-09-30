const { Sequelize } = require('sequelize');//从sequelize库导入Sequelize类
const { DataTypes } = require('sequelize');

const sequelize = new Sequelize('traveldb_demo', 'root', '123456', {
  host: 'localhost',
  dialect: 'mysql',
  port: 3306
});

const User = sequelize.define(
  'User',
  {
    // Model attributes are defined here
    userId: { type: DataTypes.INTEGER, autoIncrement: true,primaryKey: true ,allowNull: false},
    username: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      // allowNull defaults to true
    },
  },
  {
    tableName: 'users', //指定表名
  },
);

(async ()=>{
    // await User.sync({force:true});//同步模型到数据库，force:true表示如果表存在则删除后重新创建
    // console.log("User模型同步到数据库");

    //插入
    // const jane = await User.create({userId:1, username: 'Jane',email: '123@123'});
    // console.log(jane.toJSON());

    //修改
    // await User.update(
    //     {username:'lisi'},
    //     {where:{
    //         userId:1
    //     }}
    // )
    // console.log("更新成功")

    //查询修改
    // User.findOne({where:{userId:1}}).then(async user=>{
    //     user.username="wangwu"
    //     await user.save()
    //     console.log("保存成功")
    // })

    //查询
    // User.findAll().then(users=>{
    //     console.log(users)
    // })

    //删除
    // await User.destroy({where:{
    //     userId:1
    // }})
    // console.log("删除成功")
})()