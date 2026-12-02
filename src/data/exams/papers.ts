import type { ExamPaper, ExamPdf, ExamYear } from '../../types/exams'
import type { SubjectId } from '../../types/curriculum'
import { regionalPapers } from './regionalPapers'

const fuzhou = 'https://jyj.fuzhou.gov.cn/zwgk/cswz/fzygzz/tzgg/'
const quanzhou = 'https://jyj.quanzhou.gov.cn/wsbs/bgxz/'
const jingdezhen = 'https://jdz.gov.cn/zwzx/ztbd/ggqsydw/gzdt/'
const jiangxi2024 = 'https://kejian-1316004173.cos.ap-nanjing.myqcloud.com/' +
  encodeURI('试卷系列/中考卷/2024初中学业水平考试各科试卷及答案/')
const hubeiSource = 'https://www.hbjyzy.com/jiuxia/zkzt/'
const hubeiFiles = 'https://hbjyzy-store.oss-cn-shenzhen.aliyuncs.com/d/file/'

function fujian(year:ExamYear, base:string, sourcePath:string, file:string, pages:number, bytes:number, starts:readonly [number,number,number,number,number,number]):ExamPaper {
  const [math,mathAnswer,physics,physicsAnswer,chemistry,chemistryAnswer]=starts
  return {
    id:'fujian-'+year, year, province:'fujian', title:year+' 年福建中考试题与参考答案', scope:'省统考卷', edition:'多科合订',
    parts:[{subject:'math',page:math,answerPage:mathAnswer},{subject:'physics',page:physics,answerPage:physicsAnswer},{subject:'chemistry',page:chemistry,answerPage:chemistryAnswer}],
    pdf:{remote:base+file,pages,bytes,embed:false},
    source:{label:'福建省教育考试院',url:base+sourcePath,official:true},
    note:'官方合订本，选择科目可跳到试题或参考答案所在页。',
  }
}

function jx2025(subject:SubjectId, name:string, paper:readonly [string,number,number], answer:readonly [string,number,number]):ExamPaper {
  const pdf=([file,pages,bytes]:readonly [string,number,number]):ExamPdf=>({remote:jingdezhen+file,pages,bytes,embed:true,cors:true})
  return {
    id:'jiangxi-2025-'+subject,title:'2025 年江西中考'+name+'试卷',year:2025,province:'jiangxi',scope:'省统考卷',edition:'单科卷',
    parts:[{subject,page:1}],pdf:pdf(paper),answers:pdf(answer),
    source:{label:'景德镇市人民政府',url:jingdezhen+'t1031780.shtml',official:true},
  }
}

function jx2024(subject:SubjectId, name:string, pages:number, bytes:number):ExamPaper {
  const remote=jiangxi2024+encodeURIComponent(name)+'.pdf'
  return {
    id:'jiangxi-2024-'+subject,title:'2024 年江西中考'+name+'试卷',year:2024,province:'jiangxi',scope:'省统考卷',edition:'单科卷',
    parts:[{subject,page:1}],pdf:{remote,pages,bytes,embed:true},
    source:{label:'公开试卷原件',url:'https://www.nceea.cn/Article/ArticleDetails/1663',official:false},
  }
}

function hubei(year:ExamYear, subject:SubjectId, name:string, article:string, file:string, pages:number, bytes:number, answerPage?:number):ExamPaper {
  return {
    id:'hubei-'+year+'-'+subject,title:year+' 年湖北中考'+name+'试卷',year,province:'hubei',scope:'省统考卷',edition:'单科卷',
    parts:[{subject,page:1,answerPage}],pdf:{remote:hubeiFiles+file,pages,bytes,embed:false,downloadOnly:true},
    source:{label:'鄂教网公开扫描件',url:hubeiSource+article,official:false},
    note:subject==='math'?undefined:'物化合卷中'+name+'部分的单独文件。',
  }
}

export const examPapers:readonly ExamPaper[] = ([
  fujian(2026,fuzhou+'202606/','t20260623_5337122.htm','P020260623455432491102.pdf',82,157318946,[11,16,38,47,51,58]),
  hubei(2026,'math','数学','2026-06-30/71241.html','2026-06-30/73d15b6e3e91975c88ee276e1cafd9ad.pdf',10,1580508,7),
  hubei(2026,'physics','物理','2026-06-26/71238.html','2026-06-26/6ef4842e37441bf26dae7fde94e3a097.pdf',8,1580246),
  hubei(2026,'chemistry','化学','2026-06-27/71240.html','2026-06-27/ae1b6f8f7976fe59ee05e7bb82e16e4a.pdf',8,1487060,7),
  fujian(2025,quanzhou+'202506/','t20250621_3181957.htm','P020250621588521021266.pdf',83,128900427,[12,18,39,47,52,58]),
  jx2025('math','数学',['P020250620341232336229.pdf',6,5634055],['P020250620341232662260.pdf',9,4959860]),
  jx2025('physics','物理',['P020250620341232969704.pdf',5,5914719],['P020250620341233286271.pdf',2,1028333]),
  jx2025('chemistry','化学',['P020250620341233507204.pdf',5,4743563],['P020250620341233765859.pdf',2,860360]),
  hubei(2025,'math','数学','2025-06-23/70870.html','2025-06-24/b3656196269d04a9d921f2797eeeebed.pdf',11,1494615,7),
  hubei(2025,'physics','物理','2025-06-23/70870.html','2025-06-24/4a6a8348692ebc5d2149e5e6a528bea5.pdf',9,1373599,9),
  hubei(2025,'chemistry','化学','2025-06-23/70870.html','2025-06-25/51cb296abd58df6ea4423bdb8373d4ba.pdf',8,1860234,7),
  fujian(2024,quanzhou+'202406/','t20240621_3049176.htm','P020240621550310585717.pdf',81,142386168,[11,18,38,48,50,57]),
  jx2024('math','数学',6,1133651),
  jx2024('physics','物理',5,3769469),
  jx2024('chemistry','化学',5,1386863),
  {
    id:'beijing-2024-math',title:'2024 年北京中考数学试卷',year:2024,province:'beijing',scope:'市统考卷',edition:'单科卷',
    parts:[{subject:'math',page:1}],
    pdf:{remote:'https://cdn.zgkao.com/17192767260352024%E5%8C%97%E4%BA%AC%E4%B8%AD%E8%80%83%E7%9C%9F%E9%A2%98%E6%95%B0%E5%AD%A6%281%29.pdf',pages:6,bytes:2872609,embed:true,cors:true},
    source:{label:'北京中考在线',url:'https://www.zgkao.com/',official:false},
  },
  ...regionalPapers,
] satisfies ExamPaper[]).sort((a,b)=>b.year-a.year)
