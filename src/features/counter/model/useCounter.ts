import { useCallback, useState } from 'react'

import type { CounterValue } from '../../../entities/counter/model/types'

export function useCounter(initialValue: CounterValue = 0) {
  const [count, setCount] = useState<CounterValue>(initialValue)

  const increment = useCallback(() => {
    setCount((c) => c + 1)
  }, [])

  return { count, increment }
}

