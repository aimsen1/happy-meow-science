import { useEffect, useState } from 'react'
import { readStudy, subscribeStudy } from '../lib/study'

export function useStudy() {
  const [study, setStudy] = useState(readStudy)
  useEffect(() => {
    const refresh = () => setStudy(readStudy())
    const unsubscribe = subscribeStudy(refresh)
    refresh()
    return unsubscribe
  }, [])
  return study
}
