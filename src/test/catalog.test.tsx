import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { beforeAll, describe, expect, it } from 'vitest'
import { App } from '../App'
import { TextbookReader } from '../components/TextbookReader'
import { books } from '../data/books'
import { bookPath, catalog, chapterPath, searchCatalog } from '../lib/catalog'
import { readStudy } from '../lib/study'
import { searchSite } from '../lib/siteSearch'

function open(path: string) {
  return render(<MemoryRouter initialEntries={[path]} future={{ v7_startTransition:true, v7_relativeSplatPath:true }}><App/></MemoryRouter>)
}
// jsdom does not implement the native dialog top layer.
beforeAll(() => {
  HTMLDialogElement.prototype.showModal ??= function () { this.setAttribute('open', '') }
  HTMLDialogElement.prototype.close ??= function () { this.removeAttribute('open') }
})

describe('分册、章节与搜索', () => {
  it('化学拓展目录可定位新增文章并打开对应的互动实验', async () => {
    open('/subject/chemistry/explore/fun')
    const title = '同样冷下来，哪杯会析出更多晶体？'
    fireEvent.click(screen.getByRole('button',{name:title}))
    const heading = screen.getByRole('heading',{name:title})
    expect(heading).toHaveFocus()
    const article = heading.closest('article')!
    const link = article.querySelector('a[href$="/animations/solubility-lab"]')!
    expect(link).toBeInTheDocument()
    fireEvent.click(link)
    expect(await screen.findByRole('heading',{name:'溶解度曲线与析晶实验台'})).toBeVisible()
  })

  it('能搜到化学易混概念，查看两边例子并独立展开判断过程', () => {
    const route = '/subject/chemistry/book/chemistry-9b/chapter/ch-9?section=s-2'
    expect(searchCatalog('溶解度曲线的下方与上方').map(row => row.path)).toContain(route)
    const view = open(route)
    expect(screen.getByRole('heading', { name: '易混概念对照' })).toBeVisible()
    expect(screen.getByRole('heading', { name: '加入量低于曲线' })).toBeVisible()
    expect(screen.getByRole('heading', { name: '加入量高于曲线' })).toBeVisible()
    const checks = view.container.querySelectorAll<HTMLDetailsElement>('.comparison-check details')
    expect(checks).toHaveLength(2)
    expect(checks[1].open).toBe(false)
    fireEvent.click(checks[1].querySelector('summary')!)
    expect(checks[1].open).toBe(true)
    expect(checks[1]).toHaveTextContent('留下 5 g 固体')
    expect(checks[0].open).toBe(false)
    fireEvent.click(screen.getByRole('tab', { name: '易错题型' }))
    expect(screen.getByRole('heading', { name: '易混概念对照' })).toBeVisible()
    expect(view.container.querySelector('.pitfall')).toBeVisible()
  })

  it('物理速查可过滤公式和换算，并回到关联章节', () => {
    open('/subject/physics')
    fireEvent.click(screen.getByRole('link',{name:/物理公式合集/}))
    const search = screen.getByRole('searchbox',{name:'搜索名称、符号或单位'})
    fireEvent.change(search,{target:{value:'阿基米德'}})
    expect(screen.getByRole('heading',{name:'阿基米德原理'})).toBeVisible()
    expect(screen.queryByRole('heading',{name:'固体压强'})).toBeNull()
    fireEvent.click(screen.getByRole('link',{name:'浮力'}))
    expect(screen.getByRole('heading',{name:'浮力',level:1})).toBeVisible()
    fireEvent.click(screen.getByRole('link',{name:'查本节的公式与单位'}))
    fireEvent.click(screen.getByRole('button',{name:'单位与换算'}))
    fireEvent.change(screen.getByRole('searchbox',{name:'搜索名称、符号或单位'}),{target:{value:'kWh'}})
    expect(screen.queryByRole('rowheader',{name:'电能'})).toBeNull()
    fireEvent.change(screen.getByRole('combobox',{name:'主题'}),{target:{value:'electric'}})
    expect(screen.getByRole('rowheader',{name:'电能'})).toBeVisible()
  })
  it('生活中的物理展示照片署名、放大图和关联课时', () => {
    open('/subject/physics/life')
    expect(screen.getAllByRole('button',{name:/放大照片/})).toHaveLength(10)
    fireEvent.click(screen.getAllByRole('button',{name:/放大照片/})[0])
    expect(screen.getByRole('dialog',{name:'实物照片'})).toBeVisible()
    fireEvent.click(screen.getByRole('button',{name:'关闭弹窗'}))
    fireEvent.click(screen.getByRole('link',{name:'长度和时间的测量'}))
    expect(screen.getByRole('heading',{name:'长度和时间的测量'})).toBeVisible()
    expect(screen.getByRole('link',{name:/Wikimedia Commons/})).toHaveAttribute('href',expect.stringMatching(/^https:\/\/commons\.wikimedia\.org/))
  })
  it.each(books)('$id 的目录链接与每个章节入口均可访问', book => {
    const view = open(bookPath(book))
    const links = Array.from(view.container.querySelectorAll('a.tree-section'), a => a.getAttribute('href'))
    expect(links).toEqual(catalog.filter(row => row.book === book).map(row => row.path))
    const chapterLinks = Array.from(view.container.querySelectorAll('a.tree-chapter'), a => a.getAttribute('href'))
    expect(chapterLinks).toEqual(book.chapters.map(ch => chapterPath(book, ch)))
    view.unmount()
    for (const [i, chapter] of book.chapters.entries()) {
      const view = open(chapterLinks[i]!)
      expect(view.container.querySelector('h1')).toHaveTextContent(chapter.title)
      expect(view.container.querySelector('.chapter-main h2')).toHaveTextContent(chapter.sections[0].title)
      expect(view.container.querySelectorAll('.section-tabs a')).toHaveLength(chapter.sections.length)
      view.unmount()
    }
  })
  it('按章节、概念、易错点和跨字段关键词搜索', () => {
    for (const term of ['二次函数','绝对值','虚像能用光屏','数学 九年级上册 顶点']) expect(searchCatalog(term).length).toBeGreaterThan(0)
    expect(searchCatalog('   ')).toEqual([])
  })
  it('全站搜索能找到历史人物、实验别名、化学式和物理单位', () => {
    expect(searchSite('吴健雄')[0].path).toBe('/subject/physics/history?event=wu')
    expect(searchSite('掷骰子')[0].path).toBe('/animations/frequency-lab')
    expect(searchSite('ＣＯ₂')[0]).toMatchObject({ title:'二氧化碳', label:expect.stringContaining('常见物质') })
    expect(searchSite('kWh').find(row=>row.path.includes('mode=units'))).toBeDefined()
    expect(searchSite('化学 元素周期表').find(row=>row.path.endsWith('/periodic'))).toBeDefined()
    expect(searchSite('　')).toEqual([])
  })
  it('可用键盘从全站搜索进入科学史和实验', async () => {
    open('/')
    const search = screen.getByRole('searchbox')
    fireEvent.change(search,{target:{value:'吴健雄'}})
    const first = screen.getByRole('link',{name:/吴健雄团队查验微观世界的镜像/})
    fireEvent.keyDown(search,{key:'ArrowDown'})
    expect(first).toHaveFocus()
    fireEvent.click(first)
    expect(screen.getByRole('heading',{name:'吴健雄团队查验微观世界的镜像'})).toBeVisible()
    fireEvent.change(search,{target:{value:'掷骰子'}})
    fireEvent.keyDown(search,{key:'Enter'})
    expect(await screen.findByRole('heading',{name:'掷骰与频率波动'})).toBeVisible()
  })
  it('打开搜索结果，记录最近学习并保存本节完成状态', () => {
    open('/')
    const input = screen.getByRole('searchbox')
    fireEvent.change(input, { target:{ value:'虚像能用光屏' } })
    expect(screen.getByRole('status')).toHaveTextContent('找到 1 个小节')
    fireEvent.click(screen.getByRole('link', { name:/凸透镜成像的规律/ }))
    expect(screen.getByRole('heading', { name:'凸透镜成像的规律' })).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name:'标记本节已学完' }))
    expect(readStudy().completed).toContain(readStudy().recent)
    fireEvent.click(screen.getByRole('link', { name:'学习首页' }))
    fireEvent.click(screen.getByRole('link', { name:'继续学习《凸透镜成像的规律》' }))
    fireEvent.click(screen.getByRole('button', { name:'已学完 · 撤销' }))
    expect(readStudy().completed).toEqual([])
  })
  it.each(['/subject/physics/book/math-7a', '/subject/math/book/math-7a/chapter/ch-99'])('拒绝错误目录路径 %s', path => {
    open(path)
    expect(screen.getByRole('heading', { name:'没有找到这个页面' })).toBeVisible()
  })
  it('从分册卡打开和关闭电子课本，显示本册配置路径', () => {
    open('/subject/math')
    fireEvent.click(screen.getAllByRole('button', { name:'查看电子课本' })[0])
    expect(screen.getByRole('dialog')).toHaveAccessibleName('数学 · 七年级上册电子课本')
    expect(screen.getByRole('link', { name:'人教社阅读本册' })).toHaveAttribute('href', 'https://book.pep.com.cn/1321001101241/mobile/index.html')
    const catalog = new URL(screen.getByRole('link', { name:'人教社数学书目' }).getAttribute('href')!)
    expect(catalog.origin).toBe('https://jc.pep.com.cn')
    expect(Object.fromEntries(catalog.searchParams)).toEqual({ filed:'初中', subject:'数学' })
    expect(screen.getByRole('link', { name:'智慧教育平台阅读本册' })).toHaveAttribute('href', books[0].textbook.smartEduUrl)
    fireEvent.click(screen.getByText('如何配置本地 PDF'))
    expect(screen.getByText('public/textbooks/math-7a.pdf')).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name:'关闭弹窗' }))
    expect(screen.queryByRole('dialog')).toBeNull()
  })
  it('本地 PDF 通过部署基址嵌入，同时保留官方入口', () => {
    const book = { ...books[0], textbook:{ ...books[0].textbook, localPdf:'textbooks/test.pdf' } }
    render(<TextbookReader book={book} close={() => {}}/>)
    expect(screen.getByTitle('数学 · 七年级上册 PDF')).toHaveAttribute('src', import.meta.env.BASE_URL + 'textbooks/test.pdf')
    expect(screen.getByRole('link', { name:'人教社阅读本册' })).toBeVisible()
  })
  it('从化学主页打开拓展文章，并由拓展回到对应课时', async () => {
    open('/subject/chemistry')
    fireEvent.click(screen.getByRole('link',{name:/化学科学史/}))
    fireEvent.click(screen.getByRole('link',{name:/拉瓦锡把空气记入质量账本/}))
    expect(screen.getByRole('heading',{name:'拉瓦锡把空气记入质量账本'})).toHaveFocus()
    expect(screen.getByRole('link',{name:'质量守恒定律'})).toHaveAttribute('href',expect.stringContaining('ch-5?section=s-1'))
    fireEvent.click(screen.getByRole('link',{name:'趣味化学'}))
    expect(screen.getByRole('heading',{name:'一笔黑色里藏着几种颜色？'})).toBeVisible()
    expect(screen.getByRole('heading',{name:'不只数色带，也比位置'})).toBeVisible()
    expect(screen.getByRole('button',{name:'放大图解：不只数色带，也比位置'})).toBeVisible()
    fireEvent.click(screen.getByRole('link',{name:'溶液的浓度'}))
    expect(await screen.findByRole('heading',{name:'溶液的浓度'})).toBeVisible()
  })
  it('物理科学史支持直达、主题筛选、档案图放大和课时双向链接', () => {
    open('/subject/physics/history?event=ligo')
    expect(screen.getByRole('heading',{name:'LIGO 用光测量引力波留下的信号'})).toBeVisible()
    fireEvent.click(screen.getByRole('button',{name:/放大史料：LIGO/}))
    expect(screen.getByRole('dialog',{name:'史料'})).toBeVisible()
    fireEvent.click(screen.getByRole('button',{name:'关闭弹窗'}))
    expect(screen.queryByRole('dialog',{name:'史料'})).not.toBeInTheDocument()
    fireEvent.change(screen.getByLabelText('阅读主题'),{target:{value:'motion'}})
    expect(screen.queryByRole('link',{name:/伽利略把望远镜/})).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('link',{name:'杠杆'}))
    expect(screen.getByRole('heading',{name:'杠杆'})).toBeVisible()
    fireEvent.click(screen.getByRole('link',{name:'阿基米德用力臂解释平衡'}))
    expect(screen.getByRole('heading',{name:'阿基米德用力臂解释平衡'})).toBeVisible()
  })
  it('化学精讲把定义、图解和读图自检放在同一课时', () => {
    const view = open('/subject/chemistry/book/chemistry-9b/chapter/ch-9?section=s-2')
    expect(screen.getByRole('heading',{name:'固体溶解度与溶解速率'})).toBeVisible()
    expect(view.container.querySelectorAll('.concept-card')).toHaveLength(5)
    expect(view.container.querySelectorAll('.concept-card .math-figure svg[role=img]')).toHaveLength(2)
    expect(view.container.querySelector('.concept-card img')).toBeInTheDocument()
    const toggleAll = screen.getByRole('button', { name: '展开全部详解' })
    fireEvent.click(toggleAll)
    expect(view.container.querySelectorAll('.concept-more[open]')).toHaveLength(5)
    fireEvent.click(screen.getByRole('button', { name: '收起全部详解' }))
    expect(view.container.querySelectorAll('.concept-more[open]')).toHaveLength(0)
    fireEvent.click(screen.getByRole('button',{name:'放大图解：曲线与固体结晶'}))
    const diagram = screen.getByRole('dialog',{name:'曲线与固体结晶 · 图解'})
    expect(diagram.querySelector('svg[role=img]')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button',{name:'关闭弹窗'}))
    expect(screen.queryByRole('dialog')).toBeNull()
    const summary = screen.getByText('核对你的解释')
    expect(summary.closest('details')).not.toHaveAttribute('open')
    fireEvent.click(summary)
    expect(summary.closest('details')).toHaveAttribute('open')
    expect(view.container.querySelector('.concept-check details p')).toHaveTextContent('饱和溶液')
    expect(searchCatalog('过饱和').some(row=>row.section.title==='溶解度')).toBe(true)
  })
  it.each([
    ['/subject/physics/book/physics-8b/chapter/ch-8?section=s-2','相互作用力','同一物体'],
    ['/subject/chemistry/book/chemistry-9a/chapter/ch-5?section=s-1','圈出称量边界','称量边界'],
  ])('科学课时先展示重点和图，概念例子可独立展开', (path,label,caption) => {
    const view = open(path)
    const map = view.container.querySelector('.lesson-map')!
    expect(map.querySelector('h3')).toHaveTextContent('本节重点')
    expect(map.querySelector('ol')).toHaveTextContent(label)
    expect(map.querySelector('svg[role=img]')).toHaveAccessibleName(expect.stringContaining(caption))
    fireEvent.click(screen.getByRole('button',{name:'放大图解：本节重点'}))
    expect(screen.getByRole('dialog',{name:'本节重点 · 图解'}).querySelector('svg[role=img]')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button',{name:'关闭弹窗'}))
    const [first,second] = screen.getAllByText('看解释与例子').filter(item=>!item.closest('.inquiry-card'))
    expect(first.closest('details')).not.toHaveAttribute('open')
    fireEvent.click(first)
    expect(first.closest('details')).toHaveTextContent('怎么理解')
    expect(first.closest('details')).toHaveTextContent('举个例子')
    expect(second.closest('details')).not.toHaveAttribute('open')
  })
})
