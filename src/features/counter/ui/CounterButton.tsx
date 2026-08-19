import type { CounterValue } from '../../../entities/counter/model/types'

type CounterButtonProps = {
  count: CounterValue
  onIncrement: () => void
}

export function CounterButton({ count, onIncrement }: CounterButtonProps) {
  return (
    <button type="button" className="counter" onClick={onIncrement}>
      Count is {count}
    </button>
  )
}

