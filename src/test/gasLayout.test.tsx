import { it,expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { GasPrepLab } from '../components/animations/GasPrepLab'

it('制气方程式在反应符号后可以换行，两边都保留化学式渲染',()=>{
  const {container}=render(<GasPrepLab/>)
  for(const value of ['o2-kmno4','o2-h2o2','co2-caco3','h2-zn']){
    fireEvent.change(screen.getByLabelText('选择制气反应'),{target:{value}})
    const halves=container.querySelectorAll('.measurement-readings .formula-inline annotation')
    expect(halves).toHaveLength(2)
    for(const half of halves) expect(half.textContent).toMatch(/^\\ce\{/)
    expect(container.querySelector('.katex-error')).toBeNull()
  }
})
