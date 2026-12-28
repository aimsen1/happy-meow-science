import {describe,it,expect} from 'vitest'
import {screen,render,fireEvent} from '@testing-library/react'
import {matchingStacks,views} from '../lib/blockViews'
import {studio} from '../components/animations/MathStudio'

describe('由视图反推积木',()=>{
  it('有无俯视限制时的极值不同',()=>{
    const heights=[1,3,3,3]
    for(const top of [false,true]){
      const options=matchingStacks(heights,top)
      expect(views(options[0]).total).toBe(top?8:6)
      expect(views(options[options.length-1]).total).toBe(12)
    }
    expect(matchingStacks([0,0,0,0],true)).toEqual([[0,0,0,0]])
  })
  it('256 个高度组合都保留原解，增加条件后不引入新摆法',()=>{
    for(let a=0;a<=3;a++)for(let b=0;b<=3;b++)for(let c=0;c<=3;c++)for(let d=0;d<=3;d++){
      const given=[a,b,c,d]
      const all=matchingStacks(given,false)
      const constrained=matchingStacks(given,true)
      expect(constrained).toContainEqual(given)
      expect(constrained.every(x=>all.includes(x))).toBe(true)
      expect(all.every(([w,x,y,z])=>Math.max(w,y)===Math.max(a,c)&&Math.max(x,z)===Math.max(b,d)
        &&Math.max(w,x)===Math.max(a,b)&&Math.max(y,z)===Math.max(c,d))).toBe(true)
    }
  })
  it('改变占位后重新作答，演示摆法同步到滑块',()=>{
    const Blocks=studio('block-views')
    render(<Blocks/>)
    fireEvent.click(screen.getByText(/只看轮廓/))
    fireEvent.change(screen.getByLabelText('最少块数'),{target:{value:'８'}})
    fireEvent.change(screen.getByLabelText('最多块数'),{target:{value:'12'}})
    fireEvent.click(screen.getByText('核对范围'))
    fireEvent.click(screen.getByText('搭出最多的 12 块'))
    expect(screen.getByLabelText('前左层数')).toHaveValue('3')
    fireEvent.change(screen.getByLabelText('前左层数'),{target:{value:'0'}})
    expect(screen.getByLabelText('最少块数')).toHaveValue('')
    fireEvent.click(screen.getByRole('checkbox'))
    fireEvent.click(screen.getByText('查看所有可能的块数'))
    fireEvent.click(screen.getByText('搭出最少的 6 块'))
    expect(screen.getByText(/共 6 块/)).toBeVisible()
  })
})
