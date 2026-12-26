import { Link } from 'react-router-dom'
import { challenges } from '../data/physics/challenges'
import { animationTopics } from '../data/animationTopics'
import { isAnimation } from '../components/animations/registry'
import '../components/physicsNotebook.css'

export function PhysicsFun(){
  return <section>
    <Link className="text-link" to="/subject/physics">返回物理教材</Link>
    <h1>趣味物理</h1>
    <p>挑一个问题，先猜答案，再改变一个条件。比较两组读数，看看你能解释身边的哪些现象。</p>
    <div className="subject-grid">
      {Object.keys(challenges).filter(isAnimation).map((id,i)=>{
        const item=challenges[id]!
        return <Link className="subject-card physics" key={id} to={'/animations/'+id}>
          <div className="card-top"><small>第 {i+1} 站 · {animationTopics[id]}</small>
            <h3>{item.title}</h3><p>{item.question}</p>
          </div>
          <div className="card-bottom">预测并验证 →</div>
        </Link>
      })}
    </div>
  </section>
}
