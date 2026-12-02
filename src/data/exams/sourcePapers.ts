import type { SubjectId } from '../../types/curriculum'
import type { ExamProvince, ExamSourcePaper, ExamYear } from '../../types/exams'

const subjectName:Record<SubjectId,string>={math:'数学',physics:'物理',chemistry:'化学'}
const zhengzhou='https://ztc.zzedu.net.cn/lnzzzl/05/'
const zhitongche='https://app.gaokaozhitongche.com/newsexam/pc/'

function scan(
  province:ExamProvince, year:ExamYear, subject:SubjectId, url:string, official=false,
):ExamSourcePaper {
  const region=province==='henan'?'河南':'广东'
  return {
    id:province+'-'+year+'-'+subject+'-scan', title:year+' 年'+region+'中考'+subjectName[subject]+'试卷',
    province,year,subject,scope:'省统考卷',format:'原站图文试题',
    source:{url,official,label:official?'郑州教育信息网':'高考直通车'},
  }
}

function word(
  province:ExamProvince, year:ExamYear, subject:SubjectId, scope:string, slug:string, key:string,
):ExamSourcePaper {
  const region=province==='guangdong'?'广东':scope
  return {
    id:province+'-'+year+'-'+key+'-'+subject, title:year+' 年'+region+'中考'+subjectName[subject]+'试卷',
    province,year,scope,subject,format:'网页与 Word 原卷',
    source:{label:'考试卷网',url:'https://kaosj.com/papers/'+year+'/07/'+slug+'/',official:false},
  }
}

const heilongjiangPapers = [
  [2026,'qiqihar','齐齐哈尔市','math','2026-zhongkao-math-heilongjiang-qiqihar-paper'],
  [2026,'longdong','龙东地区','math','2026-zhongkao-math-heilongjiang-longdong-paper'],
  [2026,'suihua','绥化市','math','2026-zhongkao-math-heilongjiang-suihua-paper'],
  [2025,'qiqihar','齐齐哈尔市','math','2025-zhongkao-math-heilongjiang-56ed3efd05-paper'],
  [2025,'three-cities','齐齐哈尔、黑河、大兴安岭联考','physics','2025-zhongkao-paper-heilongjiang-93a97a3d51-paper'],
  [2025,'suihua','绥化市','physics','2025-zhongkao-paper-heilongjiang-suihua-2a7f080793-paper'],
  [2025,'suihua','绥化市','chemistry','2025-zhongkao-paper-heilongjiang-suihua-44357320ea-paper'],
  [2025,'daqing','大庆市','math','2025-zhongkao-math-heilongjiang-952cc14e77-paper'],
  [2024,'haerbin','哈尔滨市','physics','2024-zhongkao-paper-heilongjiang-9d63d6803b-paper'],
  [2024,'qiqihar','齐齐哈尔市','math','2024-zhongkao-math-heilongjiang-612bfed2e8-paper'],
  [2024,'qiqihar','齐齐哈尔市','physics','2024-zhongkao-paper-heilongjiang-78953c2577-paper'],
  [2024,'qiqihar','齐齐哈尔市','chemistry','2024-zhongkao-paper-heilongjiang-822d2e221d-paper'],
  [2024,'longdong','龙东地区','math','2024-zhongkao-math-heilongjiang-longdong-13c3519ef2-paper'],
  [2024,'longdong','龙东地区','physics','2024-zhongkao-paper-heilongjiang-longdong-42013eb87c-paper'],
  [2024,'longdong','龙东地区','chemistry','2024-zhongkao-paper-heilongjiang-longdong-a12e8ff94f-paper'],
  [2024,'daqing','大庆市','math','2024-zhongkao-math-heilongjiang-5a5d870de0-paper'],
  [2024,'daqing','大庆市','physics','2024-zhongkao-paper-heilongjiang-580e665043-paper'],
  [2024,'daqing','大庆市','chemistry','2024-zhongkao-paper-heilongjiang-07d26acb05-paper'],
] as const

export const examSourcePapers:readonly ExamSourcePaper[] = [
  scan('henan',2026,'math',zhitongche+'9gyBPzbD'),
  scan('henan',2026,'physics',zhitongche+'dwA4ndKM'),
  scan('henan',2026,'chemistry',zhitongche+'VgaAnGRg'),
  scan('guangdong',2026,'math',zhitongche+'RMeQGqEM'),
  scan('guangdong',2026,'physics',zhitongche+'5gzoVRrD'),
  scan('guangdong',2026,'chemistry',zhitongche+'QMmzGB3w'),
  scan('guangdong',2025,'physics',zhitongche+'aDB4Vd7w'),
  scan('guangdong',2025,'chemistry',zhitongche+'ZgPZk4aM'),
  scan('henan',2024,'math',zhengzhou+'30612100.shtml',true),
  scan('henan',2024,'physics',zhengzhou+'30612315.shtml',true),
  scan('henan',2024,'chemistry',zhengzhou+'30612317.shtml',true),
  word('guangdong',2024,'physics','省统考卷','2024-zhongkao-paper-guangdong-d0b1afe444-paper','unified'),
  word('guangdong',2024,'chemistry','省统考卷','2024-zhongkao-paper-guangdong-24aa09c22b-paper','unified'),
  ...heilongjiangPapers.map(([year,city,scope,subject,slug])=>word('heilongjiang',year,subject,scope,slug,city)),
].sort((a,b)=>b.year-a.year)
