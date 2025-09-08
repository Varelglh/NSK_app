import React from "react";

import { Container } from "reactstrap";

import Breadcrumbs from "../../components/Common/Breadcrumb";

const ReportPatrolSchedule = () => {
  document.title = "NSK Global";
  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid={true}>
          <Breadcrumbs
            title="Nsk Global"
            breadcrumbItem="Report Patrol Schedule"
          />
        </Container>
      </div>
    </React.Fragment>
  );
};

export default ReportPatrolSchedule;
