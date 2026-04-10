import { useCallback, useState } from "react";

function useModal() {
  const [selectedAlcohol, setSelectedAlcohol] = useState(null);

  const openModal = useCallback(
    (alcohol) => {
      setSelectedAlcohol(alcohol);
    },
    [setSelectedAlcohol],
  );
  const closeModal = useCallback(() => {
    setSelectedAlcohol(null);
  }, [setSelectedAlcohol]);

  return { selectedAlcohol, openModal, closeModal };
}

export default useModal;
