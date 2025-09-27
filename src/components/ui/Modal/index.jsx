import React, { useRef } from "react";
import Button from "@/components/ui/Button";
import useOutsideClick from "@/hooks/useOutsideClick";
import styles from "./Modal.module.css";


const Modal = ({ isOpen, onClose, children }) => {
  const modalRef = useRef(null);

  useOutsideClick(modalRef, onClose);

  if (!isOpen) return null;

  return (
    <div className={styles.modalBackdrop}>
      <div ref={modalRef} className={styles.modalContent}>
        <Button variant="none" className={styles.closeButton} onClick={onClose}>
          X
        </Button>
        {children}
      </div>
    </div>
  );
};

export default Modal;
