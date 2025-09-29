import React, { useState } from "react";
import ModalComponent from "../../components/ModalComponent";
import { Modal, ModalHeader, ModalBody, ModalFooter, Button } from "reactstrap";

const CCTVDetailModal = ({ isOpen, close, selectedCCTV }) => {
  if (!selectedCCTV) return null; 

  return (
    <ModalComponent
        isOpen={isOpen}
        close={close}
        title="CCTV Details"
        showFooter={false} 
      >
        <div
            style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "1.5rem",
            }}
        >
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div>
                    <p style={{ margin: 0, fontSize: "0.85rem", color: "#6B7280" }}>
                        Camera Name
                    </p>
                    <p style ={{ fontSize: "1rem", fontWeight: "600", color: "#111827" }}>
                    {selectedCCTV.name}
                    </p>
                </div>
                <div>
                    <p style= {{ margin: 0, fontSize: "0.85rem", color: "#6B7280" }}>
                        Location
                    </p>
                    <p style ={{ fontSize: "1rem", fontWeight: "600", color: "#111827" }}>
                    {selectedCCTV.location}
                    </p>
                </div>
                <div>
                    <p style= {{ margin: 0, fontSize: "0.85rem", color: "#6B7280" }}>
                        Stream Address
                    </p>
                    <p style ={{ fontSize: "1rem", fontWeight: "600", color: "#111827" }}>  
                    {selectedCCTV.stream}
                    </p>
                </div>
                <div>
                    <p style= {{ margin: 0, fontSize: "0.85rem", color: "#6B7280" }}>
                        Registration Date
                    </p>
                    <p style ={{ fontSize: "1rem", fontWeight: "600", color: "#111827" }}>  
                    {selectedCCTV.registrationDate}
                    </p>
                </div>
            </div>
        </div>
      </ModalComponent>
  );
}
export default CCTVDetailModal;

