import { useMemo } from "react";

function useAnalytics(sortedAlcohols) {
  return useMemo(() => {
    const sumPrice = sortedAlcohols.reduce(
      (total, alcohol) => total + alcohol.price,
      0,
    );
    const sumAbv = sortedAlcohols.reduce(
      (total, alcohol) => total + alcohol.abv,
      0,
    );
    return { sumPrice, sumAbv };
  }, [sortedAlcohols]);
}

export default useAnalytics;
