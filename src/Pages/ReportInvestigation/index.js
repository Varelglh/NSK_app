import React from "react";

import { Container } from "reactstrap";

import Breadcrumbs from "../../components/Common/Breadcrumb";

const ReportInvestigation = () => {
  document.title = "NSK Global";
  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid={true}>
          <Breadcrumbs
            title="Nsk Global"
            breadcrumbItem="Report Investigation"
          />
        </Container>
      </div>
    </React.Fragment>
  );
};

export default ReportInvestigation;
