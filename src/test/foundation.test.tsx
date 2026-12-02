import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { App } from '../App'
import { FormulaText } from '../components/FormulaText'

function mount(path = '/') {
  return render(<MemoryRouter initialEntries={[path]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><App/></MemoryRouter>)
}
describe('应用基础', () => {
  it.each(['数学', '物理', '化学'])('打开%s学科', name => {
    mount()
    fireEvent.click(screen.getByRole('link', { name }))
    expect(screen.getByRole('heading', { name, level: 1 })).toBeVisible()
  })
  it('切换主题并在重新挂载时恢复', () => {
    const first = mount()
    fireEvent.click(screen.getByRole('button', { name: '切换深色模式' }))
    expect(document.documentElement).toHaveClass('dark')
    first.unmount()
    mount()
    expect(screen.getByRole('button', { name: '切换浅色模式' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: '切换浅色模式' }))
    expect(document.documentElement).not.toHaveClass('dark')
  })
  it('支持导航开合及 Escape 返回菜单键', () => {
    mount()
    fireEvent.click(screen.getByRole('button', { name: '打开导航' }))
    expect(screen.getByRole('navigation',{name:'主导航'})).toHaveClass('open')
    fireEvent.keyDown(window, { key: 'Escape' })
    expect(screen.getByRole('button', { name: '打开导航' })).toHaveFocus()
  })
  it.each([['/animations', '动画实验室'], ['/mistakes', '我的错题本'], ['/subject/unknown', '没有找到这个页面']])('支持直接访问 %s', (path, heading) => {
    mount(path)
    expect(screen.getByRole('heading', { name: heading })).toBeVisible()
  })
  it('同段渲染数学公式、化学反应式和块级公式', () => {
    const { container } = render(<FormulaText>{String.raw`面积 $S=a^2$，制氧 $\ce{2H2O2 ->[MnO2] 2H2O + O2 ^}$。$$a^2+b^2=c^2$$`}</FormulaText>)
    expect(container.querySelectorAll('.katex')).toHaveLength(3)
    expect(container.querySelector('.katex-display')).toBeInTheDocument()
    expect(container.querySelector('.katex-error')).toBeNull()
    expect(container).toHaveTextContent('制氧')
  })
})
