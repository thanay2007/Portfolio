import { PropsWithChildren, useCallback, useState } from "react";
import { LoadingContext } from "./useLoading";
import Loading from "../components/Loading";

export const LoadingProvider = ({ children }: PropsWithChildren) => {
  const [isLoading, setIsLoading] = useState(() => {
    return window.matchMedia("(min-width: 1025px)").matches;
  });
  const [loading, setLoading] = useState(0);
  const finishLoading = useCallback(() => setIsLoading(false), []);

  return (
    <LoadingContext.Provider value={{ isLoading, setLoading }}>
      {isLoading && <Loading percent={loading} onComplete={finishLoading} />}
      <main className="main-body">{children}</main>
    </LoadingContext.Provider>
  );
};
