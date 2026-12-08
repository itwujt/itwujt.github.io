---
title: "Java 基础语法"
category: "Java 基础"
menu: "基础语法"
route: "/java/basic_grammar"
source: "src/components/article/java/BasicGrammar.vue"
status: "已还原"
---
# Java 基础语法

Java 是强类型语言（同 C），像 php，js 等均是弱类型语言，举例说明 java 的申请变量的样例：

新建 Sample.java 文件

```java
public class Sample {
    public staic void main(String[] args) {
        // 声明和初始化，延续 C 语言的编程习惯
        int num = 0;
        // java 中的换行输出
        System.out.println("Best Wu");
        // 基本 for 循环
        for(int i = 0;i < 10;i++) {
            System.out.println(i);
        }

        // 引用数据类型 如
        Set<Integer> set = HashSet<>();
        String str = new String("Best Wu");
        int[] nums = {1, 2, 3};
        // foreach
        for(Integer obj : set) {
            // 打印对象时会自动调用对象的 toString()
            System.out.println(obj);
        }
    }
}
```

上边创建了一个 .java 文件定义了一个 Sample 类，注意类名要和文件名保持一致，一个 java 文件只能有一个**公共**的外部类，一个 java 文件中可以有很多类（比如内部类）

## 实体类样例

```java
// 包名
Package com.bestwu.domain;
// 引入类
import java.lang.Integer;
import java.lang.String;

/**
 * 用户实体 <br>
 * @author Best Wu
 */
public class Person {
    /**
     * 用户id
     */
    private Integer userId;
    /**
     * 用户名
     */
    private String username;
    /**
     * 用户电话
     */
    private String telephone;
    /**
     * 密码
     */
    private String password;
     /**
     * 无参构造函数
     */
    public Person(){}
     /**
     * 全参构造函数
     */
    public Person(Integer userId, String username, String telephone, String password) {
        this.userId = userId;
        this.username = username;
        this.telephone = telephone;
        this.password = password;
    }

    public Integer getUserId() {
        return this.userId;
    }
    public void setUserId(Integer userId) {
        this.userId = userId;
    }

    public String getUsername() {
        return this.username;
    }
    public void setUsername(String username) {
        this.username = username;
    }

    public String getTelephone() {
        return this.telephone;
    }
    public String setTelephone(String telephone) {
        this.telephone = telephone;
    }

    public String getPassword() {
        return this.password;
    }
    public void setPassword(String password) {
        this.password = password;
    }

     /**
     * 重写 toString()
     */
    @Override
    public String toSting() {
        return "Person (userId=" + this.userId + ", username=" + this.username + ", telephone="
            + this.telephone + ", password=" + this.password + ")";
    }

    /**
     * 执行 main 方法
     */
    public staic void main(String[] args) {
        Person person = new Person();
        person.setUserId(0);
        person.setUsername("Best Wu");
        person.setTelephone("185****1650");
        person.setPassword("******");
        System.out.println(person);
    }

}
```

## Java 循环结构

- while 循环
- do…while 循环
- for 循环

起初在代码中演示了 for 循环的两种方式，其实在 Java 8 中还可以使用函数方式的 foreach

#### while 循环

```java
// 无限循环
while(true) {
    System.out.println(1);
}

// 基本条件循环
int i = 0;
while(i <= 10) {
    i++;
    System.out.println(i);
}
```

#### do while 循环

```java
int i = 0;
do {
   System.out.println(1);
   i++;
} while(i <= 10);
```

do while 与 while 的区别在于 do while 先执行一遍 do 中的代码块，然后再走 while 条件判断，而 while 循环则是先执行判断再走 while 中的代码块。

#### for 循环

```java
for(int i = 0;i < 10;i++) {
    System.out.println(i);
}

List<Integer> list = new ArrayList<>();
list.add(0);
list.add(1);
list.add(2);
list.add(3);
for(Integer obj : list) {
    System.out.println(obj);
}
```

#### 关键字 break/continue

- break 跳出循环且终止循环
- continue 跳出本次循环但不终止后续循环

## Java 条件语句

```java
boolean flag = false;
if(flag) {
    System.out.println(true);
} else {
    System.out.println(false);
}

int i = 10;

if(i == 0) {
    System.out.println(0);
} else if(i <= 10) {
    System.out.println(10);
} else {
    System.out.println("i > 10");
}

int type = 0;
switch(type) {
    case 0:
        System.out.println(0);
        break;
    case 1:
        System.out.println(1);
        break;
    default: break;
}
```

## Java 数组

```java
// 声明一个长度为 5 的数组
int[] arr = new int[5];
// 初始化一个数组，且数组长度为6 ，索引从 0-5 分别存放的元素是 0-5
int[] brr = {0, 1, 2, 3, 4, 5};
// 不建议使用这种语法，语法本身并无错，没记错的话 c 语言是这样声明的 int arr[] 这种
int crr[] = {0, 1, 2, 3, 4, 5};
```

## Java 继承、封装、多态、抽象

**类的封装**，什么是类的封装呢，我在上边写到 Person 类的定义，其实类中已经有 private 和 public 访问修饰符来区分了，public 和 private 是最为常用的，也是两个极端，public 修饰的成员是公有的，支持外部访问的，private 私有的，只能类内访问，子类都不可以访问到，而 protected 修饰的则是子类能访问的，默认不写的时候是 default 的。protected 修饰的成员，包内所有类可见，包外有继承关系的子类可见。default 本类可见和同包可见，不同包的子类不可见。所以封装在我看来就是规定成员的可见性，控制外部的访问权限。（**注意，其实控制不住，因为有反射**），那么有一个问题来了，为什么 Java 语言有反射这种机制的存在，还要有封装这种概念？在我看来，是因为封装表达的是一种通用的语义，也就是说告诉使用者开发者的真实想法是什么样的。

**继承**， 继承的表示，在 Java 中的单词是 extend 其意为扩展，继承就是将父类的成员携带到本类中，对父类的方法的重写，以及对父类成员变量的获取，无论是通过 protected 的方式获取到的，还是说通过 public 公有方法获取到的。

**多态**， 这个就是说父类的引用指向子类的对象，这个不光是发生在类与类之间，也可以是接口和实现类之间。如：

```java
Object obj = "123";
Object obj2 = 123;

Object obj3 = new String("123");
Object obj4 = new Integer(123);

// 接口与实现类
List<String> list = new ArrayList<>();
```

**抽象**， 抽象类与接口，抽象类在于被继承，而接口在于被实现，在 Java 中 子类继承父类（单继承，不支持多继承），而类实现接口（允许多实现），接口在一定程度上来讲弥补了单继承这一规定。抽象注重的是抽象方法，因为有的方法在业务上，是动态的，需要具体的重写。
