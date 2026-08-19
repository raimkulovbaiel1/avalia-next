import { CounterButton, useCounter } from '../../../features/counter'

export function CounterWidget() {
  const { count, increment } = useCounter(0)

  return <CounterButton count={count} onIncrement={increment} />
}

