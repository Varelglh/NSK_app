import React from "react";
import { Modal, ModalBody } from "reactstrap";
import ButtonComponent from "./ButtonComponent";

const ModalDetailComponent = ({
  title,
  isOpen,
  close,
  children,
  idForm,
  size,
  props,
  isLoading = false,
}) => {
  return (
    <Modal
      alignment="relative"
      isOpen={isOpen}
      onExit={close}
      size={size}
      style={{ bottom: 0, top: 0 }}
    >
      <div className="modal-header align-items-center">
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <p className="modal-title">&nbsp;{title}</p>
          <ButtonComponent
            onClick={close}
            className="button-custom"
            backgroundColor="transparent"
            backgroundHover="grey"
          >
            X
          </ButtonComponent>
        </div>
      </div>
      <ModalBody className="modal-body" style={{ color: "white" }}>
        {children}{" "}
      </ModalBody>
    </Modal>
  );
};

export default ModalDetailComponent;
