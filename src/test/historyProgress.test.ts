import { describe, expect, it } from 'vitest'
import { exportStudy, importStudy, readStudy, updateHistoryProgress, updateStudy } from '../lib/study'

describe('科学史学习备份', () => {
  it('旧版备份缺少科学史字段仍可导入，且保留本机科学史进度', () => {
    updateHistoryProgress(() => ({
      recentBySubject: { physics: { storyId:'ligo', trailId:'seeing-with-light' } },
      readStories: ['faraday'],
      passedTasks: ['ligo/align-signals'],
    }))
    importStudy(JSON.stringify({
      format: 'happy-meow-study', version: 1,
      study: { recent: '', completed: [], mistakeIds: [], favoriteIds: [], masteredIds: [] },
    }))
    expect(readStudy().history).toEqual({
      recentBySubject: { physics: { storyId:'ligo', trailId:'seeing-with-light' } }, readStories: ['faraday'], passedTasks: ['ligo/align-signals'],
    })
  })

  it('备份合并按故事和题目标识去重，保留本机阅读位置并补齐另一科记录', () => {
    updateHistoryProgress(() => ({
      recentBySubject: { physics: { storyId:'ligo', trailId:'seeing-with-light' } },
      readStories: ['ligo'],
      passedTasks: ['ligo/align-signals'],
    }))
    const backup = JSON.parse(exportStudy())
    backup.study.history = {
      recentBySubject: { chemistry: 'oxygen', physics: 'hertz' },
      readStories: ['ligo', 'oxygen', 'future-story'],
      passedTasks: ['ligo/align-signals', 'ligo/compare-delay', 'ligo/removed-task'],
    }
    importStudy(JSON.stringify(backup))
    importStudy(JSON.stringify(backup))
    expect(JSON.parse(exportStudy()).study.history).toEqual({
      recentBySubject: { physics: { storyId:'ligo', trailId:'seeing-with-light' }, chemistry: { storyId:'oxygen' } },
      readStories: ['ligo', 'oxygen'],
      passedTasks: ['ligo/align-signals', 'ligo/compare-delay'],
    })
  })

  it('科学史字段损坏时，导入有明确错误并保留原有数据', () => {
    updateStudy({ favoriteIds: ['math-absolute-1'] })
    const before = exportStudy()
    const bad = JSON.parse(before)
    bad.study.history = { recentBySubject: {}, readStories: 'ligo', passedTasks: [] }
    expect(() => importStudy(JSON.stringify(bad))).toThrow(/科学史进度格式无效/)
    expect(exportStudy()).toBe(before)
  })
})
