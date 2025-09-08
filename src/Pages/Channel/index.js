import React from "react";

import { Container } from "reactstrap";

import Breadcrumbs from "../../components/Common/Breadcrumb";

const Channel = () => {
  document.title = "NSK Global";
  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid={true}>
          <Breadcrumbs title="Nsk Global" breadcrumbItem="Channel" />
        </Container>
      </div>
    </React.Fragment>
  );
};

export default Channel;
