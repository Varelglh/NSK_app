import { Modal, ModalBody, ModalFooter } from "reactstrap";
import ButtonComponent from "./ButtonComponent";

const ModalComponent = ({
  title,
  isOpen,
  close,
  children,
  idForm,
  // size = 'md',
  props,
  isLoading = false,
  showFooter = true,   // <--- tambahin default true
}) => {
  return (
    <Modal centered isOpen={isOpen} toggle={close} size={"lg"}>
      <div
        className="modal-header align-items-center"
        style={{ background: "none", color: "#061e2c", borderBottom: "none" }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <p className="modal-title text-custom">
            <i className="fa fa-plus"></i>
            &nbsp;{title}
          </p>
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
      <ModalBody className="modal-body" style={{ color: "#061e2c" }}>
        {children}
      </ModalBody>

      {showFooter && (   // <--- dibungkus kondisi
        <ModalFooter className="modal-footer" style={{ borderTop: "none" }}>
          <ButtonComponent
            color="white"
            backgroundColor="#F00"
            backgroundHover="#b50407"
            onClick={close}
          >
            <i className="fa fa-ban me-1" size="sm" />
            &nbsp;Cancel
          </ButtonComponent>
          <ButtonComponent
            color="white"
            backgroundColor="#34C759"
            backgroundHover="#2c9346"
            type="submit"
            form={idForm}
          >
            <i className="fa fa-plus-circle me-1" size="sm" />
            &nbsp;Save
          </ButtonComponent>
        </ModalFooter>
      )}
    </Modal>
  );
};

export default ModalComponent;
