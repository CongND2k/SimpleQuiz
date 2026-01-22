import { Dispatch, SetStateAction, useEffect } from 'react'

const useTimer = (
  timer: number,
  setTimer: Dispatch<SetStateAction<number>>,
  isPaused: boolean,
  onExpire: () => void
) => {
  useEffect(() => {
    if (isPaused) {
      return
    }

    if (timer <= 0) {
      onExpire()
      return
    }

    const countTimer = setTimeout(() => {
      setTimer((prevTimer) => Math.max(prevTimer - 1, 0))
    }, 1000)

    return () => clearTimeout(countTimer)
  }, [timer, setTimer, isPaused, onExpire])
}

export default useTimer
