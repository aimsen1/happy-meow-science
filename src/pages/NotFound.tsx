import { Link } from 'react-router-dom'
export function NotFound() {
  return <section className="resource route-missing"><h1>没有找到这个页面</h1>
    <p>可以从首页选择学科，或按地区查找中考真题。</p>
    <div className="volume-actions"><Link className="btn-fill" to="/">返回学习首页</Link><Link className="btn-outline" to="/exams">查中考真题</Link></div>
  </section>
}
