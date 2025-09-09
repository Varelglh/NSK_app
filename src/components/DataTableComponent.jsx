import DataTable from "react-data-table-component";

const DataTableComponent = ({
  props,
  columns,
  data,
  setPage,
  countPerPage,
}) => {
  return (
    <DataTable
      columns={columns}
      data={data.content}
      pagination
      paginationServer
      paginationTotalRows={data.totalElements}
      paginationPerPage={countPerPage}
      paginationComponentOptions={{
        noRowsPerPage: true,
      }}
      onChangePage={(page) => setPage(page - 1)}
      striped
      dense
      {...props}
    />
  );
};

export default DataTableComponent;
