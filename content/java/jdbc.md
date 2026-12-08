---
title: "JDBC"
category: "Java 基础"
menu: "JDBC"
route: "/java/jdbc"
source: "src/components/article/java/Jdbc.vue"
status: "已还原"
---
# JDBC

## 什么是 JDBC？

JDBC（Java Data Base Connectivity，Java 数据库连接），是一种用于执行 SQL 语句的 Java API，可以为多种关系型数据库提供统一访问，它由一组用Java语言编写的类和接口组成。JDBC 提供了一种基准，据此可以构建更高级的工具和接口，使数据库开发人员能够编写数据库应用程序。

## 数据库驱动

我们安装好数据库之后，我们的应用程序也是不能直接使用数据库的，必须要通过相应的数据库驱动程序，通过驱动程序去和数据库打交道。其实也就是数据库厂商的 JDBC 接口实现，即对 Connection 等接口的实现类的jar文件。

![数据库驱动](../assets/数据库驱动.png)

## 常用接口

#### 1.Driver接口

Driver 接口由数据库厂家提供，作为 java 开发人员，只需要使用 Driver 接口就可以了。在编程中要连接数据库，必须先装载特定厂商的数据库驱动程序，不同的数据库有不同的装载方法。如：

装载 MySql 驱动：Class.forName("com.mysql.jdbc.Driver");

装载 Oracle 驱动：Class.forName("oracle.jdbc.driver.OracleDriver");

#### 2.Connection接口

Connection 与特定数据库的连接（会话），在连接上下文中执行 sql 语句并返回结果。`DriverManager.getConnection(url, user, password)`方法建立在 JDBC URL中定义的数据库 Connection 连接上。

连接 MySql 数据库：`Connection conn = DriverManager.getConnection("jdbc:mysql://host:port/database", "user", "password");`

连接 Oracle 数据库：`Connection conn = DriverManager.getConnection("jdbc:oracle:thin:@host:port:database", "user", "password");`

连接 SqlServer 数据库：`Connection conn = DriverManager.getConnection("jdbc:microsoft:sqlserver://host:port; DatabaseName=database", "user", "password");`

**常用方法：**

- createStatement()：创建向数据库发送sql的statement对象。
- prepareStatement(sql) ：创建向数据库发送预编译sql的PrepareSatement对象。
- prepareCall(sql)：创建执行存储过程的callableStatement对象。
- setAutoCommit(boolean autoCommit)：设置事务是否自动提交。
- commit() ：在链接上提交事务。
- rollback() ：在此链接上回滚事务。

#### 3.Statement接口

用于执行静态SQL语句并返回它所生成结果的对象。

**三种 Statement 类：**

- Statement：由 createStatement 创建，用于发送简单的SQL语句（不带参数）。
- PreparedStatement ：继承自 Statement 接口，由 preparedStatement 创建，用于发送含有一个或多个参数的 SQL 语句。PreparedStatement 对象比 Statement 对象的效率更高，并且可以防止 SQL 注入，所以我们一般都使用PreparedStatement。
- CallableStatement：继承自 PreparedStatement 接口，由方法 prepareCall 创建，用于调用存储过程。

**常用 Statement 方法：**

- execute(String sql):运行语句，返回是否有结果集
- executeQuery(String sql)：运行select语句，返回ResultSet结果集。
- executeUpdate(String sql)：运行insert/update/delete操作，返回更新的行数。
- addBatch(String sql) ：把多条sql语句放到一个批处理中。
- executeBatch()：向数据库发送一批sql语句执行。

#### 4.ResultSet接口

**ResultSet 提供检索不同类型字段的方法，常用的有：**

- getString(int index)、getString(String columnName)：获得在数据库里是 varchar、char 等类型的数据对象。
- getFloat(int index)、getFloat(String columnName)：获得在数据库里是 Float 类型的数据对象。
- getDate(int index)、getDate(String columnName)：获得在数据库里是 Date 类型的数据。
- getBoolean(int index)、getBoolean(String columnName)：获得在数据库里是 Boolean 类型的数据。
- getObject(int index)、getObject(String columnName)：获取在数据库里任意类型的数据。

**ResultSet还提供了对结果集进行滚动的方法：**

- next()：移动到下一行
- Previous()：移动到前一行
- absolute(int row)：移动到指定行
- beforeFirst()：移动 resultSet 的最前面。
- afterLast() ：移动到 resultSet 的最后面。

使用后依次关闭对象及连接：ResultSet → Statement → Connection

```java
package com.lang.jdbc.utils;

import com.lang.jdbc.loader.DbPropertiesLoader;
import com.lang.jdbc.prop.DBProperties;

import java.sql.*;

/**
 * @author Best Wu
 */
public class DBUtil {
    /**
     * 用来获取连接
     */
    public static Connection getConnection(String jdbcURL, String username, String password) {
        try {
            return DriverManager.getConnection(jdbcURL, username, password);
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return null;
    }

    /**
     * 获取连接的帮助类
     */
    public static Connection connectionHelper() {
        // 自定义的 properties 文件，流读取文件
        DBProperties dbProperties = DbPropertiesLoader.loadPropByBufferedReader();
        return DBUtil.getConnection(dbProperties.getUrl(), dbProperties.getUsername(), dbProperties.getPassword());
    }

    /**
     * 释放资源
     */
    public static void releaseResource(Connection connection, Statement statement, ResultSet resultSet) {
        if (resultSet != null) {
            try {
                resultSet.close();
            } catch (SQLException e) {
                e.printStackTrace();
            } finally {
                resultSet = null;
            }
        }
        if (statement != null) {
            try {
                statement.close();
            } catch (SQLException e) {
                e.printStackTrace();
            } finally {
                statement = null;
            }
        }
        if (connection != null) {
            try {
                connection.close();
            } catch (SQLException e) {
                e.printStackTrace();
            } finally {
                connection = null;
            }
        }
    }

}
```

```java
package com.lang.jdbc.prop;

/**
 * @author Best Wu
 */
public class DBProperties {

    private String driverClassName;
    private String url;
    private String username;
    private String password;

    public DBProperties() {
    }

    public DBProperties(String driverClassName, String url, String username, String password) {
        this.driverClassName = driverClassName;
        this.url = url;
        this.username = username;
        this.password = password;
    }

    public String getDriverClassName() {
        return driverClassName;
    }

    public void setDriverClassName(String driverClassName) {
        this.driverClassName = driverClassName;
    }

    public String getUrl() {
        return url;
    }

    public void setUrl(String url) {
        this.url = url;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    @Override
    public String toString() {
        return "DBProperties{" +
                "driverClassName='" + driverClassName + '\'' +
                ", url='" + url + '\'' +
                ", username='" + username + '\'' +
                ", password='" + password + '\'' +
                '}';
    }
}
```

```java
package com.lang.jdbc.loader;

import com.lang.jdbc.prop.DBProperties;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.nio.charset.Charset;
import java.util.Properties;

/**
 * @author Best Wu
 */
public class DbPropertiesLoader {

    public static DBProperties loadPropByBufferedReader() {
        DBProperties dbProperties = new DBProperties();
        InputStream fin = DbPropertiesLoader.class.getClassLoader()
                .getResourceAsStream("JDBC.properties");
        BufferedReader reader = new BufferedReader(new InputStreamReader(fin, Charset.forName("GBK")));
        try {
            String line = "";
            while ((line = reader.readLine()) != null) {
                String[] split = line.split("=");
                if (split[0].equals("DB.driverClassName") && !"".equals(split[1])) {
                    dbProperties.setDriverClassName(split[1]);
                } else if (split[0].equals("DB.url") && !"".equals(split[1] + "=" + split[2] + "=" + split[3] + "=" + split[4])) {
                    dbProperties.setUrl(split[1] + "=" + split[2] + "=" + split[3] + "=" + split[4]);
                } else if (split[0].equals("DB.username") && !"".equals(split[1])) {
                    dbProperties.setUsername(split[1]);
                } else if (split[0].equals("DB.password") && !"".equals(split[1])) {
                    dbProperties.setPassword(split[1]);
                }
            }
            return dbProperties;
        } catch (IOException e) {
            e.printStackTrace();
        }
        return new DBProperties();
    }

    public static DBProperties loadProp() {
        Properties prop = new Properties();
        InputStream fin = DbPropertiesLoader.class.getClassLoader()
                .getResourceAsStream("JDBC.properties");
        try {
            prop.load(fin);
            String driverClassName = prop.getProperty("DB.driverClassName");
            String url = prop.getProperty("DB.url");
            String username = prop.getProperty("DB.username");
            String password = prop.getProperty("DB.password");
            if (driverClassName != null && url != null && username != null && password != null) {
                return new DBProperties(driverClassName, url, username, password);
            }
        } catch (IOException e) {
            e.printStackTrace();
        }
        return new DBProperties();
    }

}
```

```properties
DB.driverClassName=com.mysql.cj.jdbc.Driver
DB.url=jdbc:mysql://localhost:3306/demo?characterEncoding=utf-8&useUnicode=true&serverTimezone=GMT%2B8
DB.username=root
DB.password=root
```

**使用样例**

```java
private static final String SQL_QUERY_ALL_USER =
            "select user_id, account, password " +
            "from user " +
            "where 1 = 1";

public List<User> queryAllUser() {
    // 开启连接
    Connection connection = DBUtil.connectionHelper();
    PreparedStatement preparedStatement = null;
    ResultSet resultSet = null;
    try {
        preparedStatement = connection.prepareStatement(SQL_QUERY_ALL_USER);
        resultSet = preparedStatement.executeQuery();
        while (resultSet.next()) {
            Integer userId = resultSet.getInt("user_id");
            String account = resultSet.getString("account");
            String password = resultSet.getString("password");
            resList.add(new UserDTO(userId, account, password));
        }
        return resList;
    } catch (SQLException e) {
        e.printStackTrace();
    } finally {
        DBUtil.releaseResource(connection, statement, resultSet);
    }
    return null;
}
```

## 事务

### 基本概念

一组要么同时执行成功，要么同时执行失败的 SQL 语句。是数据库操作的一个执行单元。

### 事务四大基本原则 ACID

#### A: atomicity(原子性)， 操作这些指令时，要么全部执行成功，要么全部不执行。只要其中一个指令执行失 败，所有的指令都执行失败，数据进行回滚 rollback 回到执行指令前的数据状态。

#### C: consistency(一致性)，事务的执行使数据从一个状态转换为另一个状态，但是对于整个数据的完整性保 持稳定。

#### I: isolation(隔离性)，在该事务执行的过程中，无论发生的任何数据的改变都应该只存在于该事务中，对外 界不存在任何影响，只有在事务确定正确提交之后，才会显示该事务对数据的改变，其它事务才能获取 到这些改变后的数据。

#### D: durability(持久性)，当事务正确完成后，它对于数据的改变是永久性的。

### 事务的隔离级别

#### 由低到高

- read uncommitted 读未提交
- read committed 读提交
- repeatable read 可重复读
- serializable 序列化

#### 脏读：

当一个事务正在访问数据，并且对数据进行了修改，而且没有提交到数据库，这时另外一个事务也访问这个数据，然后使用了该数据。

#### 不可重复读：

在一个事务内，多次读取同一数据，在这个事务还没有结束时，另一个事务也访问该同一数据。那么在第一个事务中的两次读取数据之间，由于第二个事务的修改，那么第一个事务两次读到的数据不一样。

#### 幻读：

当事务不是独立执行时发生的一种现象，例如第一个事务对一个表中的数据进行了修改，这种修改涉及到表中**全部数据行**，同时第二个事务也修改这个表中的数据，这种修改是向表中插入一条新数据。那么就会发生操作第一个事务的用户发现表中还有**没有修改的数据行**。

**√ 表示可能出现**

**× 不会出现**

| 隔离级别 | 脏读 | 不可重复读 | 幻读 |
| --- | --- | --- | --- |
| read uncommitted | √ | √ | √ |
| read committed | × | √ | √ |
| repeatable read | × | × | √ |
| serializable | × | × | × |
