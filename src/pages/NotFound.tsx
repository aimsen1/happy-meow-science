import { Link } from 'react-router-dom'
export function NotFound() {
  return <section className="resource"><h1>没有找到这个页面</h1><Link to="/">返回学习首页</Link></section>
}
