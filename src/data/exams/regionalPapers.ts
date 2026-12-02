import type { ExamPaper } from '../../types/exams'

const zhitongche = 'https://app.gaokaozhitongche.com/newsexam/pc/'
const zhitongchePdf = 'https://img.gaokaozhitongche.com/resource/pdf/paper/'
const zhitongcheArchive = 'https://imgs.app.gaokaozhitongche.com/resource/pdf/paper/'
const xiaoxin = 'https://www.jymxkt.com/'

export const regionalPapers:readonly ExamPaper[] = [
  {
    id:'henan-2025-physics',title:'2025 年河南中考物理试卷',year:2025,province:'henan',scope:'省统考卷',edition:'单科卷',
    parts:[{subject:'physics',page:1}],
    pdf:{remote:xiaoxin+'zb_users/upload/2026/03/'+encodeURIComponent('2025年河南省中考物理试题')+'.pdf',pages:4,bytes:2168078,embed:true},
    answers:{remote:xiaoxin+'zb_users/upload/2026/02/20260228151025177226262575255.pdf',pages:3,bytes:644200,embed:true},
    source:{label:'小欣物理',url:xiaoxin+'index.php/post/55.html',official:false},
    note:'试卷为教师重排版，可切换查看参考答案。',
  },
  {
    id:'guangdong-2025-math',title:'2025 年广东中考数学试卷',year:2025,province:'guangdong',scope:'省统考卷',edition:'单科卷',
    parts:[{subject:'math',page:1,answerPage:8}],
    pdf:{remote:zhitongchePdf+'202507/20250703020601_y0gvw6.pdf',pages:13,bytes:4283916,embed:true,cors:true},
    source:{label:'高考直通车',url:zhitongche+'6Mnn9WEM',official:false},
  },
  {
    id:'guangdong-2025-shenzhen-math',title:'2025 年深圳中考数学试卷',year:2025,province:'guangdong',scope:'深圳市卷',edition:'单科卷',
    parts:[{subject:'math',page:1,answerPage:7}],
    pdf:{remote:zhitongchePdf+'202507/20250701063517_Peuwhs.pdf',pages:12,bytes:3444168,embed:true,cors:true},
    source:{label:'高考直通车',url:zhitongche+'AwoV08QM',official:false},
  },
  {
    id:'guangdong-2024-math',title:'2024 年广东中考数学试卷',year:2024,province:'guangdong',scope:'省统考卷',edition:'单科卷',
    parts:[{subject:'math',page:1,answerPage:7}],
    pdf:{remote:zhitongcheArchive+'202407/20240702080602_it4GXR.pdf',pages:18,bytes:4517400,embed:true},
    source:{label:'高考直通车',url:zhitongche+'jwbOyEGg',official:false},
    note:'文件附有手写解答。',
  },
]
