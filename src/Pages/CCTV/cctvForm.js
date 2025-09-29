import React, { useState } from "react";
import ModalComponent from "../../components/ModalComponent";
import { FormGroup, Label, Input } from "reactstrap";

const CCTVFormModal = ({ isOpen, close, onSave }) => {

  const [formData, setFormData] = useState({
    name: "",
    location: "",
    stream: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

 
  const handleSubmit = (e) => {
    e.preventDefault();

   
    const newData = {
      ...formData,
      registrationDate: new Date().toLocaleString("en-GB",
        { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' }
      ).replace(',',' '),
    };

    onSave(newData); 
    close(); 

  
    setFormData({
      name: "",
      location: "",
      stream: "",
    });
  };

  return (
    <ModalComponent
      isOpen={isOpen}
      close={close}
      title="Create CCTV"   
      idForm="cctvForm"
    >
      <form id="cctvForm" onSubmit={handleSubmit}>
        <FormGroup>
          <Label for="name">Camera Name *</Label>
          <Input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Camera Name"
            required
          />
        </FormGroup>

        <FormGroup>
          <Label for="location">Location *</Label>
          <Input
            type="text"
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="Camera Location"
            required
          />
        </FormGroup>

        <FormGroup>
          <Label for="stream">Stream Address *</Label>
          <Input
            type="text"
            id="stream"
            name="stream"
            value={formData.stream}
            onChange={handleChange}
            placeholder="Camera Stream Address"
            required
          />
        </FormGroup>
      </form>
    </ModalComponent>
  );
};

export default CCTVFormModal;
