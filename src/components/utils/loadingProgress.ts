export function setProgress(setLoading: (value: number) => void) {
  let percent = 0;
  let finish: (() => void) | undefined;

  let interval = setInterval(() => {
    if (percent <= 50) {
      percent += Math.round(Math.random() * 5);
      setLoading(percent);
    } else {
      clearInterval(interval);
      interval = setInterval(() => {
        percent += Math.round(Math.random());
        setLoading(percent);
        if (percent > 91) clearInterval(interval);
      }, 2000);
    }
  }, 100);

  function cancel() {
    clearInterval(interval);
    finish?.();
    finish = undefined;
  }

  function clear() {
    percent = 100;
    setLoading(percent);
    cancel();
  }

  function loaded() {
    cancel();
    return new Promise<void>((resolve) => {
      if (percent === 100) {
        resolve();
        return;
      }
      finish = resolve;
      interval = setInterval(() => {
        percent++;
        setLoading(percent);
        if (percent === 100) cancel();
      }, 2);
    });
  }

  return { loaded, clear, cancel };
}
