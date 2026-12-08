const modules = import.meta.glob('../content/**/*.md', { eager: true })

const routeOrder = [
  '/java/datatype',
  '/java/basic_grammar',
  '/java/jdbc',
  '/java/java_lock',
  '/orm/mybatis',
  '/orm/hibernate',
  '/orm/jpa',
  '/framework/spring_ioc',
  '/framework/spring_ioc_bean_life',
  '/framework/spring_mvc',
  '/framework/spring_aop',
  '/framework/spring_boot',
  '/framework/mybatis_spring',
  '/framework/mybatis_spring_boot',
  '/framework/spring_cloud_netflix_eureka',
  '/framework/spring_cloud_netflix_zuul',
  '/framework/spring_cloud_gateway',
  '/design_patterns/singleton',
  '/propcenter/apollo',
  '/computer_about/composition',
  '/computer_about/crc',
]

const categoryOrder = [
  'Java 基础',
  'ORM',
  'Spring 基础',
  'Spring Cloud',
  '设计模式',
  '配置中心',
  '计算机相关知识',
]

export const posts = Object.values(modules)
  .filter((mod) => mod.route)
  .map((mod) => ({
    component: mod.default,
    title: mod.title,
    category: mod.category,
    menu: mod.menu || mod.title,
    route: mod.route,
    status: mod.status || '',
  }))
  .sort((a, b) => {
    const left = routeOrder.indexOf(a.route)
    const right = routeOrder.indexOf(b.route)
    return (left === -1 ? 1000 : left) - (right === -1 ? 1000 : right)
  })

export const categories = categoryOrder
  .map((name) => ({
    name,
    posts: posts.filter((post) => post.category === name && post.status === '已还原'),
  }))
  .filter((group) => group.posts.length > 0)
