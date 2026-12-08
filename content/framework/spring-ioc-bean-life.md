---
title: "Spring IoC 容器中 Bean 的生命周期"
category: "Spring 基础"
menu: "Spring IoC 容器中 Bean 的生命周期"
route: "/framework/spring_ioc_bean_life"
source: "src/components/article/framework/SpringIoCBeanLife.vue"
status: "已还原"
---
# Spring IoC 容器中 Bean 的生命周期

Spring IoC 容器管理的 Bean 默认都是单例设计模式的，即每个 Bean 只有一个实例化的 Bean 对象存在于 Spring IoC 容器中，因此 Spring IoC 容器需要负责管理 Bean 的产生、使用和销毁等生命周期。

#### Spring IoC 容器中的 Bean 的生命周期可以分为以下 4 类：

- Bean 自身方法
- Bean 生命周期接口方法
- 容器级生命周期接口方法
- 工厂级处理接口方法

  各个阶段涉及的具体接口和方法如下表所示：

| Spring Bean 生命周期各阶段 | 相关接口及方法 |
| --- | --- |
| Bean 自身方法 | Bean 本身业务的方法；<br>配置文件中 init-method 和 destory-method 指定的方法 |
| Bean 生命周期接口方法 | InitializingBean 接口<br>DisposableBean 接口<br>BeanNameAware 接口<br>ApplicationContextAware 接口<br>BeanFactoryAware 接口<br>其他 |
| 容器级生命周期接口方法<br>（一般称为“后处理器”） | InstantiationAwareBeanPostProcessor 接口实现<br>BeanPostProcessor 接口实现 |
| 工厂级生命周期接口方法<br>（也可以归为容器级的） | AspectJWeavingEnabler<br>ConfigurationClassPostProcessor<br>CustomAutowireConfigurer 等 |

## Bean 自身方法和 Bean 生命周期接口方法

- init-method：指定某个方法在 Bean 实例化完成，依赖关系设置结束后执行。
- destory-method：指定某个方法在 Bean 销毁之前被执行。
- InitializingBean 接口：指定在 Bean 实例化完成，依赖关系设置结束后执行（在 init-method 之前执行）。
- DisposableBean 接口：指定某个方法在 Bean 销毁之前被执行（在 destory-method 之前执行）。
- ApplicationContextAware 接口：在实例化 Bean 时，为 Bean 注入 ApplicationContext。
- BeanNameAware 接口：在实例化 Bean 时，为 Bean 注入 beanName。

以下代码示例：

```java
/**
 * Bean 的生命周期
 * @author Best Wu
 */
public class BeanLifeCycle implements BeanNameAware, ApplicationContextAware, InitializingBean, DiposableBean {
    public BeanLifeCycle(){
        System.out.println("1.【Bean级别】构造器执行了");
    }

    @Override
    public void setBeanName(String name) {
        System.out.println("2.【Bean级别】setBeanName 方法执行了");
    }

    @Override
    public void setApplicationContext(ApplicationContext applicationContext) {
        System.out.println("3.【Bean级别】setApplicationContext 方法执行了");
    }

    @Override
    public void afterPropertiesSet() throws Exception {
        System.out.println("4.【Bean级别】afterPropertiesSet 方法执行了");
    }

    /**
     * 声明 Bean 的时候 指定初始化 方法
     */
    public void lifeCycleInit() {
        System.out.println("5.【Bean级别】init-method 指定的方法执行了");
    }

    /**
     * 业务
     */
    public void sayHello() {
        System.out.println("6.【Bean级别】sayHello 方法执行了");
    }

    @Override
    public void destory() throws Exception {
        System.out.println("7.【Bean级别】destory 方法执行了");
    }

    /**
     * 声明 Bean 的时候 指定销毁 方法
     */
    public void lifeCycleDestory() {
        System.out.println("8.【Bean级别】destory-method 指定的方法执行了");
    }
}
```

执行顺序：

1. 执行构造器
2. 执行 BeanNameAware 接口的 setBeanName(String name) 方法
3. 执行 ApplicationContextAware 接口的 setApplicationContext(ApplicationContext applicationContext) 方法
4. 执行 InitializingBean 接口的 afterPropertiesSet() 方法
5. 执行 init-method 指定的方法
6. 执行运行时 Bean 中的业务方法
7. 执行 DisposableBean 接口的 destroy() 方法
8. 执行 destory-method 指定的方法

## 容器级生命周期接口方法

容器级生命周期接口方法有 InstantiationAwareBeanPostProcessor 和 BeanPostProcessor 这两个接口，一般也将其实现类称为后处理器。容器生命周期接口的实现独立于 Spring IoC 容器中的 Bean，其是以容器扩展的形式注册到 Spring 中的。无论 Spring IoC 管理任何的 Bean，这些后处理器都会发生作用。因此后处理器影响范围是全局的 Spring IoC 容器中的 Bean。用户可以通过编写合理的后处理器来实现感兴趣的 Bean 加工处理逻辑。

- BeanPostProcessor 接口：此接口的方法可以对 Bean 的属性进行更改。
- InstantiationAwareBeanPostProcessor 接口：此接口可以在 Bean 实例化前、Bean 实例化后分别进行操作，也可以对 Bean 实例化后进行属性操作（为 BeanPostProcessor 的子接口）
- InstantiationAwareBeanPostProcessorAdapter：适配器类

以下代码示例：

```java
/**
 * Bean级别生命周期 + 容器级别生命周期
 * @author Best Wu
 */
public class ContainerLifeCycle extends InstantiationAwareBeanPostProcessorAdapter {
    public ContainerLifeCycle() {
        System.out.println("1.【容器级别】ContainerLifeCycle 构造器执行了");
    }

     /**
     * 接口方法和实例化 Bean 之前调用
     * @param beanClass
     * @param beanName
     */
    @Override
    public Obejct postProcessBeforInstantiation(Class beanClass, String beanName) {
        System.out.println("2.【容器级别】postProcessBeforInstantiation 方法执行了，class=" + beanClass);
        return null;
    }
     /**
     * 设置某个属性时调用
     * @param pvs
     * @param pds
     * @param bean
     * @param beanName
     */
    @Override
    public PropertyValues postProcessPropertyValues(PropertyValues pvs, PropertyDescriptor[] pds, Object bean, String beanName) {
        System.out.println("3.【容器级别】postProcessPropertyValues 方法执行了，beanClass=" + bean.getClass());
        return pvs;
    }
     /**
     * 接口方法和实例化 Bean 之后调用
     * @param bean
     * @param beanName
     */
    @Override
    public Object postProcessAfterInitialization(Object bean, String beanName) {
        System.out.println("4.【容器级别】postProcessAfterInitialization 方法执行了，beanClass=" + bean.getClass());
        return null;
    }

}
```

执行顺序：

1. ContainerLifeCycle：构造器最先执行
2. postProcessBeforeInstantiation：接口方法和实例化 Bean 之前调用
3. postProcessPropertyValues：设置某个属性时调用
4. postProcessAfterInitialization：接口方法和实例化 Bean 之后调用

## 工厂级生命周期接口方法

工厂级生命周期接口方法涉及到的有 BeanFactoryPostProcessor 接口。 代码示例：

```java
/**
 * 工厂级生命周期
 * @author Best Wu
 */
public class FactoryLifeCycle implements BeanFactoryPostProcessor {
    public FactoryLifeCycle() {
        System.out.println("1.【工厂级别】FactoryLifeCycle 构造器执行了");
    }

    @Override
    public void postProcessBeanFactory(ConfigurableListableBeanFactory beanFactory) throws BeansException {
        System.out.println("2.【工厂级别】postProcessBeanFactory 方法执行了");
    }
}
```

执行顺序：

1. FactoryLifeCycle：构造器最先执行
2. postProcessBeanFactory：接口方法优先于容器级别构造器执行
