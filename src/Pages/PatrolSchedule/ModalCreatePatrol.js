import React, { useState, useEffect } from "react";
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Form,
  FormGroup,
  Label,
  Input,
  Row,
  Col,
} from "reactstrap";
import { useDispatch, useSelector } from "react-redux";
import {
  createPatrolSchedule,
  getPatrolSchedule,
} from "../../redux/action/patrolScheduleAction";
import { getUserPage } from "../../redux/action/userAction";
import { getChannelPage } from "../../redux/action/channelAction";

const ModalCreatePatrol = ({ isOpen, toggle, page = 0, countPerPage = 10 }) => {
  const dispatch = useDispatch();

  const { dataUserPage } = useSelector((state) => state.user);
  const { dataChannelPage } = useSelector((state) => state.channel || {});
  const { isCreatingPatrolSchedule } = useSelector(
    (state) => state.patrolSchedule || {}
  );

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    startDate: "",
    endDate: "",
    channelId: "",
    picUserId: "",
    status: "Not Started",
  });

  useEffect(() => {
    dispatch(getUserPage({ page: 0, size: 100 }));
    dispatch(getChannelPage({ page: 0, size: 100 }));
  }, [dispatch]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const formatDateTime = (dt) => {
    if (!dt) return "";
    const formatted = dt.replace("T", " ");
    return formatted.length === 16 ? `${formatted}:00` : formatted;
  };

  const handleSubmit = () => {
    if (
      !formData.name ||
      !formData.startDate ||
      !formData.endDate ||
      !formData.channelId ||
      !formData.picUserId
    ) {
      alert("❌ Semua field wajib diisi (minimal yang bertanda *).");
      return;
    }

    const formattedData = {
      ...formData,
      startDate: formatDateTime(formData.startDate),
      endDate: formatDateTime(formData.endDate),
    };

    console.log("📤 Sending Patrol Create:", formattedData);

    dispatch(createPatrolSchedule(formattedData))
      .unwrap()
      .then(() => {
        alert("✅ Jadwal patroli berhasil dibuat!");
        toggle();
        dispatch(getPatrolSchedule({ page, size: countPerPage }));
      })
      .catch((err) => {
        alert("❌ Gagal membuat jadwal: " + err);
      });
  };

  return (
    <Modal isOpen={isOpen} toggle={toggle} size="md" centered>
      <ModalHeader toggle={toggle}>Tambah Jadwal Patroli</ModalHeader>
      <ModalBody>
        <Form>
          <FormGroup>
            <Label>Nama Jadwal Patroli *</Label>
            <Input
              type="text"
              name="name"
              placeholder="Nama Patroli"
              value={formData.name}
              onChange={handleChange}
            />
          </FormGroup>

          <FormGroup>
            <Label>Description</Label>
            <Input
              type="textarea"
              name="description"
              placeholder="Deskripsi Patroli"
              value={formData.description}
              onChange={handleChange}
            />
          </FormGroup>

          <Row>
            <Col md={6}>
              <FormGroup>
                <Label>Start Date *</Label>
                <Input
                  type="datetime-local"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleChange}
                />
              </FormGroup>
            </Col>
            <Col md={6}>
              <FormGroup>
                <Label>End Date *</Label>
                <Input
                  type="datetime-local"
                  name="endDate"
                  value={formData.endDate}
                  onChange={handleChange}
                />
              </FormGroup>
            </Col>
          </Row>

          <Row>
            <Col md={6}>
              <FormGroup>
                <Label>Pilih Channel *</Label>
                <Input
                  type="select"
                  name="channelId"
                  value={formData.channelId}
                  onChange={handleChange}
                >
                  <option value="">Pilih Channel</option>
                  {(dataChannelPage?.data || []).map((ch) => (
                    <option key={ch.channelId} value={ch.channelId}>
                      {ch.channelId}
                    </option>
                  ))}
                </Input>
              </FormGroup>
            </Col>
            <Col md={6}>
              <FormGroup>
                <Label>Nama PIC *</Label>
                <Input
                  type="select"
                  name="picUserId"
                  value={formData.picUserId}
                  onChange={handleChange}
                >
                  <option value="">Pilih PIC</option>
                  {dataUserPage?.content?.map((user) => (
                    <option key={user.id} value={user.id}>
                      {[user.firstname, user.lastname]
                        .filter(Boolean)
                        .join(" ") || user.username}
                    </option>
                  ))}
                </Input>
              </FormGroup>
            </Col>
          </Row>

          <FormGroup>
            <Label>Status</Label>
            <Input type="text" name="status" value={formData.status} readOnly />
          </FormGroup>
        </Form>
      </ModalBody>

      <ModalFooter>
        <Button color="secondary" onClick={toggle}>
          Close
        </Button>
        <Button
          color="primary"
          onClick={handleSubmit}
          disabled={isCreatingPatrolSchedule}
        >
          {isCreatingPatrolSchedule ? "Saving..." : "Save changes"}
        </Button>
      </ModalFooter>
    </Modal>
  );
};

export default ModalCreatePatrol;
