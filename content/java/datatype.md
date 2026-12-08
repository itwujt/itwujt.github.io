---
title: "Java 数据类型"
category: "Java 基础"
menu: "数据类型"
route: "/java/datatype"
source: "src/components/article/java/DataType.vue"
status: "已还原"
---
# Java 数据类型

## 基本数据类型

java 语言有 8 种基本数据类型，分别是：

- byte 默认值为 0
- short 默认值为 0
- int 默认值为 0
- long 默认值为 0L
- char 默认值为 'u0000'
- float 默认值为 0.0f
- double 默认值为 0.0d
- boolean 默认值为 false

### 基本数据类型各自占多少字节

先来了解两个单词：

#### bit： 位是计算机存储数据的最小单位，指二进制数的一个位数，其值为 0 或 1

#### byte：字节是计算机存储容量的基本单位，一个字节由 8 位 二进制数组成。在计算机内部，一个字节可以表示一个数据，也可以表示一个英文字母，两个字节可以表示一个汉字（有编码格式作为前提，UTF-8的话是 3 个字节表示一个汉字）

1 Byte = 8 bit

1 KB = 1024 Byte = 8 * 1024 bit

1 MB = 1024 KB = 1024 * 1024 * 8 bit

1 GB = 1024 MB = 1024 * 1024 * 1024 * 8 bit

1 TB = 1024 GB = 1024 * 1024 * 1024 * 1024 * 8 bit

- byte => 8 bit => 1 Byte
- short => 16 bit => 2 Byte
- int => 32 bit => 4 Byte
- long => 64 bit => 8 Byte
- char => 16 bit => 2 Byte
- float => 32 bit => 4 Byte
- double => 64 bit => 8 Byte
- boolean => 1 bit => 对于 boolean 的占用字节大小待商榷

  官方给出的描述是：

  **The boolean data type has only two possible values: true and false. Use this data type for simple flags that track true/false conditions. This data type represents one bit of information, but its "size" isn't something that's precisely defined.**

  布尔数据类型只有两个可能的值：真和假。将此数据类型用于跟踪真/假条件的简单标志。这个数据类型表达一些信息，但是它的“大小”不是精确定义的

  JVM 规范指出 boolean 当做 int 处理，也就是 4 个字节，boolean 数组当做 byte 数组处理。

### 自动类型转换

**整型、实型（常量）、字符型数据可以混合运算。运算中，不同类型的数据先转化为同一类型，然后进行运算。**

转换从低级到高级：

byte,short,char —> int —> long —> float —> double

#### 数据类型转换必须满足如下规则：

- 不能对boolean类型进行类型转换。
- 不能把对象类型转换成不相关类的对象。
- 在把容量大的类型转换为容量小的类型时必须使用强制类型转换。
- 转换过程中可能导致溢出或损失精度，例如：

```java
int i = 128;
byte b = (byte)i;
```

因为 byte 类型是 8 位，最大值为127，所以当 int 强制转换为 byte 类型时，值 128 时候就会导致溢出。

- 浮点数到整数的转换是通过舍弃小数得到，而不是四舍五入，例如：

```java
(int)23.7 == 23;
(int)-45.89f == -45
```

```java
public class Sample {
        public static void main(String[] args){
            //定义一个char类型
            char c1='a';
            //char自动类型转换为int
            int i1 = c1;
            System.out.println("char自动类型转换为int后的值等于"+ i1);
            //定义一个char类型
            char c2 = 'A';
            //char 类型和 int 类型计算
            int i2 = c2 + 1;
            System.out.println("char类型和int计算后的值等于" + i2);
        }
}
```

**运行的结果是：**

**char自动类型转换为int后的值等于97**

**char类型和int计算后的值等于66**

### 强制类型转换

- 条件是转换的数据类型必须是兼容的。
- 格式：(type)value type是要强制类型转换后的数据类型 实例：

```java
public class Sample {
    public static void main(String[] args){
        int i1 = 123;
        //强制类型转换为byte
        byte b = (byte)i1;
        System.out.println("int强制类型转换为byte后的值等于" + b);
    }
}
```

运行结果：

int强制类型转换为byte后的值等于123

## 引用数据类型

### 包装数据类型

- Byte
- Short
- Integer
- Long
- Float
- Double
- Character
- Boolean

  上述的包装数据类型是对 java 基本数据类型的包装，基本数据类型不具备对象的特征，当程序有些地方必须使用对象的时候，例如集合中的泛型（是不允许出现基本数据类型的），这时，如果一个 ArrayList 中存储的是数字的话，那么就以 Integer 包装数据类型为例：

  ```java
  // java 5+
  List<Integer> list = new ArrayList<>();
  ```

### 引用数据类型

在Java中，引用类型的变量非常类似于C/C++的指针。引用类型指向一个对象，指向对象的变量是引用变量。这些变量在声明时被指定为一个特定的类型，比如 Employee、Puppy 等。变量一旦声明后，类型就不能被改变了。

其中对象、数组都是引用数据类型，并且所有引用数据类型的默认值都是 null。

多态的概念中，我们常见到如下：

```java
List<Integer> list = new LinkedList<>();
list = new ArrayList<>();
```

一个引用变量可以用来引用任何与之兼容的类型。
