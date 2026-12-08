---
title: "CRC 冗余校验码"
category: "计算机相关知识"
menu: "CRC 循环冗余校验码"
route: "/computer_about/crc"
source: "src/components/article/computer/Crc.vue"
status: "已还原"
---
# CRC 冗余校验码

## Cyclic Redundancy Check，CRC

### 概念：

循环冗余校验码是在 n 位有效信息位后拼接 k 位校验位构成的，它通过除法运算来建立有效信息和校验位之间的约定关系，是一种具有很强检错纠错能力的校验码。

### 编码思想：

CRC 校验采用**多项式编码方法**。就是将待编码的 n 位有效信息看做是一个 n 阶的二进制多项式 M(x)。

例如一个 8 位二进制数 10110101 可以表示为：

```
1x^7 + 0x^6 + 1x^5 + 1x^4 + 0x^3 + 1x^2 + 0x^1 + 1x^0 = x^7 + x^5 + x^4 + x^2 + 1
```

再用另一个**约定多项式** G(x) 去除 M(x)，可得：

```
M(x) / G(x) = Q(x) + R(x) / G(x)    =>   M(x) - R(x) = Q(x) * G(x)
```

在传送过程中，发送方可以把 M(x) - R(x) 作为编好的校验码进行传送，接收方接收到编码后，仍然使用原**约定多项式** G(x) 去除，如果能够整除。即余数为 0 ，则表示该校验码传送正确；如果不能够整除，即余数不为 0 ，则表示该校验码传送有误。

### 计算方法说明：

#### 模 2 运算

M(x) - R(x) 是减法操作，可能需要涉及借位运算，难以用简单的拼接方法实现编码。为了回避借位，CRC 码采用了模 2 运算。所以说 CRC 码是一种基于模 2 运算建立编码规律的校验码。

下面简介模 2 运算：

##### 模 2 加减（异或运算）

相同为 0，不同为 1，即：

```
0 + 0 = 0    0 + 1 = 1    1 + 0 = 1    1 + 1 = 0
0 - 0 = 0    0 - 1 = 1    1 - 0 = 1    1 - 1 = 0
```

##### 模 2 乘法（基于模 2 加减）

示例： 1101 * 1001 = 1100101

![模二乘法](../assets/模二乘法.png)

每一位乘完后，使用**模二加运算**，得出的是模 2 乘法的结果。

##### 模 2 除法（基于模 2 加减）

示例： 1000000 / 1001 = 1001，余数为 001

![模二除法](../assets/模二除法.png)

除法运算除后，做**模二减运算**，得出的是模 2 除法的结果。

### CRC 编码方法：

1. 把待编的 n 位有效信息表示为多项式 M(x)：

![原信息码多项式](../assets/原信息码多项式.png)

其中 Ci = 0 或 1，对应 n 位有效信息中第 i 位的信息。

选择一个 k + 1 位的生成多项式 G(x) 作为约定除数：

![约定多项式](../assets/约定多项式.png)

其中 Gi = 0 或 1，对应 k + 1 位的生成多项式中第 i 位的信息。

2. 将 M(x) 左移 k 位，得到 n + k 位的 M(x) * x^k。然后按模 2 除法，用 M(x) * x^k 除以 G(x) ，得到 k 位余数 R(x) ：

```
M(x) * x^k / G(x) = Q(x) + R(x) / G(x)
```

3. 将 M(x) * x^k 与余数 R(x) 做模 2 加，得：

```
M(x) * x^k / G(x) = Q(x) + R(x) / G(x)  =>

M(x) * x^k + R(x) = Q(x) * G(x) + R(x) + R(x) = Q(x) * G(x)
```

注意，在模 2 加的条件下， R(x) + R(x) = 0。

由上式可知，因为 M(x) * x^k + R(x) 可以被 G(x) 整除，所以可作为循环冗余码。又因为 M(x) * x^k 可以将 M(x) 左移 k 位得到，M(x) * x^k 中后 k 位全为 0 ，所以 M(x) * x^k 与 R(x) 的模 2 加可用简单的拼接来实现，即将 k 位的 R(x) 拼接到 M(x) * x^k 的后 k 位，就形成了 n + k 位循环冗余校验码。

### Java 代码实现：

```java
package com.bestwu;

import lombok.extern.slf4j.Slf4j;
import org.junit.Test;

import java.nio.charset.StandardCharsets;

/**
 * <br>
 *
 * @author Best Wu
 * @date 2020/7/7 20:46 <br>
 */
@Slf4j
public class CrcDemo {
    /**
     * 约定多项式 GX 11010011
     */
    private static final byte GX = (byte) (0b11010011 & 0x000000ff);

    /**
     * 求 CRC 冗余校验码
     * @param inString 输入的原信息码
     * @return java.lang.String
     */
    public static String crc(String inString) {
        byte[] bytes = inString.getBytes(StandardCharsets.UTF_8);
        byte rx = mod2Div(bytes);
        bytes = inString.getBytes(StandardCharsets.UTF_8);
        byte[] newBytes = new byte[bytes.length + 1];
        for (int i = 0; i < bytes.length; i++) {
            newBytes[i] = bytes[i];
        }
        newBytes[bytes.length] = rx;
        return bytes2Hex(newBytes);
    }

    /**
     * 检验数据是否被修改过
     * @param hexCrc 16进制 CRC
     * @return boolean  true 未修改， false 修改过了
     */
    public static boolean adjust(String hexCrc) {
        byte[] bytes = hex2Bytes(hexCrc);
        return mod2Div(bytes) == 0;
    }

    /**
     * 还原 原信息码（根据约定生成多项式）
     * @param hexCrc 16进制 CRC
     * @return java.lang.String
     */
    public static String reduction(String hexCrc) {
        byte[] bytes = hex2Bytes(hexCrc);
        byte[] newBytes = new byte[bytes.length - 1];
        for (int i = 0; i < newBytes.length; i++) {
            newBytes[i] = bytes[i];
        }
        return new String(newBytes, StandardCharsets.UTF_8);
    }

    /**
     * byte[] 转 16进制字符串
     * @param bytes byte[]
     * @return java.lang.String
     */
    private static String bytes2Hex(byte[] bytes) {
        StringBuilder hexStr = new StringBuilder();
        int num = 0;
        for (int i = 0; i < bytes.length; i++) {
            num = bytes[i];
            if (num < 0) {
                num += 256;
            }
            if (num < 16) {
                hexStr.append("0");
            }
            hexStr.append(Integer.toHexString(num));
        }
        String result = hexStr.toString().toUpperCase();
        if (result.charAt(0) == '0') {
            result = result.substring(1);
        }
        return result;
    }

    /**
     * 16 进制字符串转换为 byte[]
     * @param hexString 16 进制字符串
     * @return byte[]
     */
    private static byte[] hex2Bytes(String hexString) {
        // 16进制字符串的长度
        int hexStringLen = hexString.length();
        if (hexStringLen % 2 != 0) {
            byte[] bytes = new byte[hexStringLen / 2 + 1];
            for (int i = 0; i < bytes.length; i++) {
                if (i * 2 + 2 > hexStringLen) {
                    bytes[i] = (byte) Integer.parseInt(hexString.substring(i * 2), 16);
                    continue;
                }
                bytes[i] = (byte) Integer.parseInt(hexString.substring(i * 2, i * 2 + 2), 16);
            }
            return bytes;
        }
        byte[] bytes = new byte[hexStringLen / 2];
        for (int i = 0; i < bytes.length; i++) {
            if (i * 2 + 2 > hexStringLen) {
                bytes[i] = (byte) Integer.parseInt(hexString.substring(i * 2), 16);
                continue;
            }
            bytes[i] = (byte) Integer.parseInt(hexString.substring(i * 2, i * 2 + 2), 16);
        }
        return bytes;
    }

    /**
     * 将字节数组整体，左移一位 <br>
     * @param bytes 需要移位的字节数组
     */
    private static void shift(byte[] bytes) {
        int len = bytes.length;

        for (int i = 0; i < len; i++) {
            if (i < len - 1) {
                // 不是最后一个字节
                bytes[i] = (byte) ((bytes[i] << 1) + (bytes[i + 1] >>> 7) & 0x00000001);
            } else {
                // 最后一个字节
                bytes[i] = (byte) (bytes[i] << 1);
            }
        }
    }

    /**
     * 做模 2 除法运算
     * @param bytes 字节数组
     * @return byte[0] 第一个字节的数据
     */
    private static byte mod2Div(byte[] bytes) {
        // 先要算出总共要除多少次，有几个字节就乘以8
        // mx = 1111 0000 1110 0011，gx = 1101 0011
        // 那么在做除法的时候 mx 先向左移 7位，因为 gx 是 8位，所以左移 7位，
        // 那么你一共需要除以 16次，所以两个字节 就是 2 * 8
        int count = bytes.length * 8;
        for (int i = 0; i < count; i++) {
            byte temp = bytes[0];
            if (((temp >>> 7) & 0x00000001) == 0) {
                shift(bytes);
            } else {
                bytes[0] = (byte) ((bytes[0] ^ GX) & 0x000000ff);
                shift(bytes);
            }
        }
        return (byte) (bytes[0] & 0x000000ff);
    }

    @Test
    public void test0() {
        System.out.println(Integer.toBinaryString(GX & 0x000000ff));
    }

    @Test
    public void test1() {
        String str = "AB00D23DEF9A00";
        String crc = CrcDemo.crc(str);
        System.out.println(CrcDemo.adjust(crc));
        System.out.println(CrcDemo.reduction(crc));
    }

}
```
