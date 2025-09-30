const { Sequelize } = require('sequelize');//从sequelize库导入Sequelize类
const { DataTypes } = require('sequelize');

const sequelize = new Sequelize('traveldb_demo', 'root', '123456', {
  host: 'localhost',
  dialect: 'mysql',
  port: 3306,
  define: {
    charset: 'utf8',
    collate: 'utf8_general_ci'
  },
  dialectOptions: {
    charset: 'utf8mb4',
    collate: 'utf8mb4_unicode_ci'
  }
});

const Student =sequelize.define(
  'Student',
  {
    sid: { 
      type: DataTypes.INTEGER, 
      autoIncrement: true,
      primaryKey: true,
      allowNull: false
    },
    sname: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    sex: {
      type: DataTypes.ENUM,
      values: ['male', 'female']
    },
  },
  {
    tableName: 'students', //指定表名
  },
);

const MClass = sequelize.define(
  'MClass',
  {
    // Model attributes are defined here
    cid: { type: DataTypes.INTEGER, autoIncrement: true,primaryKey: true ,allowNull: false},
    cname: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    tableName: 'classes', //指定表名
  },
);

(async ()=>{
    MClass.hasMany(Student,{foreignKey:'class_id',sourceKey:'cid'});
    Student.belongsTo(MClass,{foreignKey:'class_id',targetKey:'cid'});

    await sequelize.sync({force:false,alter:true});//同步模型到数据库，force:true表示如果表存在则删除后重新创建
    console.log("模型同步到数据库");

    // const c1 = await MClass.create({cname:'前端1班',desc:'前端班'});
    // const s1 = await Student.create({sname:'zs',sex:'male'});
    // const s2 = await Student.create({sname:'zs2',sex:'female'});

    // s1.setMClass(c1);//设置关联
    // s2.setMClass(c1);


    // c1.addStudents([s1,s2]);

    //方法1
    // const class1 = await MClass.findOne({
    //     where:{cid:5},
    //     include:Student
    // });
    // console.log(JSON.stringify(class1));

    //方法2
    // const c2 = await MClass.findOne({where:{cid:5}})
    // const students = await c2.getStudents();
    // console.log(students)


    await Student.destroy({
        where:{sid:22 }
    })
    console.log("删除成功")


})()