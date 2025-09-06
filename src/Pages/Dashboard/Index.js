import React from "react";

import { Container } from "reactstrap";

import Breadcrumbs from "../../components/Common/Breadcrumb";

const Dashboard = () => {
  document.title = "Dashboard | Symox - React Admin & Dashboard Template";
  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid={true}>
          <Breadcrumbs title="Symox" breadcrumbItem="Welcome !" />
         
          
        </Container>
      </div>
    </React.Fragment>
  );
};

export default Dashboard;
