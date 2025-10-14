import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Card, CardBody, CardHeader, Col, Container, Row } from "reactstrap";

import Breadcrumbs from "../../components/Common/Breadcrumb";
import DataTableComponent from "../../components/DataTableComponent";
import ButtonComponent from "../../components/ButtonComponent";
import CCTVFormModal from "./cctvForm";
import CCTVDetailModal from "./cctvDetail";

import {
  getCameraPage,
  createCamera,
  deleteCamera,
} from "../../redux/action/cameraAction"; 

const CCTV = () => {
  document.title = "NSK";

  const dispatch = useDispatch();

  const { dataCameraPage, isFetchingCamera, isCreatingCamera, isDeletingCamera } =
    useSelector((state) => state.camera);

  const [selectedCCTVId, setSelectedCCTVId] = useState(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const [page, setPage] = useState(0);
  const [countPerPage, setCountPerPage] = useState(10);


  useEffect(() => {
    dispatch(getCameraPage({ page, size: countPerPage }));
  }, [dispatch, page, countPerPage]);


  const handleSaveCCTV = async (formData) => {
    const payload = {
      id: formData.id || null,
      name: formData.name,
      brand: formData.brand,
      url: formData.url,
      username: formData.username,
      password: formData.password,
      ipAddress: formData.ipAddress,
      macAddress: formData.macAddress,
      location: formData.location,
      description: formData.description,
      isActive: formData.isActive ?? true,
    };

    const res = await dispatch(createCamera(payload));

    if (res.meta.requestStatus === "fulfilled") {
      alert("✅ CCTV berhasil ditambahkan!");
      dispatch(getCameraPage({ page, size: countPerPage }));
      setIsCreateOpen(false);
    } else {
      alert("❌ Gagal menambahkan CCTV: " + res.payload);
    }
  };


  const handleDelete = (row) => {
    if (window.confirm(`Yakin ingin menghapus kamera: ${row.name}?`)) {
      dispatch(deleteCamera(row.id))
        .unwrap()
        .then(() => {
          alert("✅ CCTV berhasil dihapus!");
          dispatch(getCameraPage({ page, size: countPerPage }));
        })
        .catch((err) => {
          alert("❌ Gagal menghapus CCTV: " + err);
        });
    }
  };

  const handleView = (row) => {
    setSelectedCCTVId(row.id);
    setIsDetailOpen(true);
  };

  const columns = [
    { name: "ID", selector: (row) => row.id, sortable: true },
    { name: "Name", selector: (row) => row.name, sortable: true },
    { name: "Brand", selector: (row) => row.brand },
    { name: "Location", selector: (row) => row.location },
    { name: "IP Address", selector: (row) => row.ipAddress },
    { name: "MAC Address", selector: (row) => row.macAddress },
    { name: "Active", selector: (row) => (row.isActive ? "Yes" : "No") },
    {
      name: "Created At",
      selector: (row) =>
        row.createdAt ? new Date(row.createdAt).toLocaleString() : "-",
    },
    {
      name: "Action",
      cell: (row) => (
        <div style={{ display: "flex", gap: "10px" }}>
          <i
            className="dripicons-preview"
            style={{ cursor: "pointer", color: "blue" }}
            onClick={() => handleView(row)}
          />
          <i
            className="dripicons-trash"
            style={{ cursor: "pointer", color: "red" }}
            onClick={() => handleDelete(row)}
          />
        </div>
      ),
    },
  ];

  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid>
          <Row>
            <Col>
              <Breadcrumbs title="NSK" breadcrumbItem="CCTV" />
            </Col>
          </Row>

          <Row style={{ paddingTop: "15px", marginBottom: "15px" }}>
            <Col xs={12}>
              <Card className="mb-3">
                <CardHeader>
                  <Row>
                    <Col xs={6}></Col>
                    <Col xs={6} style={{ textAlign: "right" }}>
                      <ButtonComponent
                        onClick={() => setIsCreateOpen(true)}
                        color="white"
                        backgroundColor="#0076ff"
                        backgroundHover="#0056b3"
                        type="button"
                        disabled={isCreatingCamera}
                      >
                        <i className="dripicons-plus me-1" />
                        Add New
                      </ButtonComponent>
                    </Col>
                  </Row>
                </CardHeader>

                <CardBody>
                  {isFetchingCamera ? (
                    <p>Loading data...</p>
                  ) : (
                    <DataTableComponent
                      data={dataCameraPage}
                      page={page}
                      countPerPage={countPerPage}
                      totalRows={dataCameraPage?.totalElements || 0}
                      columns={columns}
                      setPage={setPage}
                      isLoading={isFetchingCamera || isDeletingCamera}
                    />
                  )}
                </CardBody>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Form Modal Create */}
      <CCTVFormModal
        isOpen={isCreateOpen}
        close={() => setIsCreateOpen(false)}
        onSave={handleSaveCCTV}
        showFooter={false}
      />

      {/* Modal Detail */}
      <CCTVDetailModal
        isOpen={isDetailOpen}
        close={() => setIsDetailOpen(false)}
        selectedCCTVId={selectedCCTVId}
      />
    </React.Fragment>
  );
};

export default CCTV;
