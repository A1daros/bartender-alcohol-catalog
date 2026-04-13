import { useCallback, useState } from "react";

function useModal() {
  const [selectedAlcohol, setSelectedAlcohol] = useState(null);

  const openModal = useCallback((alcohol) => {
    setSelectedAlcohol(alcohol);
  }, []);
  const closeModal = useCallback(() => {
    setSelectedAlcohol(null);
  }, []);

  return { selectedAlcohol, openModal, closeModal };
}

export default useModal;
