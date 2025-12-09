import { Box, Typography, useTheme } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { tokens } from "../../theme";
import { mockDataInvoices } from "../../data/mockData";
import Header from "../../components/Header";

const Invoices = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  const columns = [
    { field: "id", headerName: "ID", fkex: 0.5 },
    {
      field: "name",
      headerName: "Name",
      flex: 1,
      cellClassName: "name-column--cell",
    },
    {
      field: "phone",
      headerName: "Phone Number",
      flex: 1,
    },
    {
      field: "email",
      headerName: "Email",
      flex: 1,
    },
    {
      field: "cost",
      headerName: "Cost",
      flex: 1,
      cellClassName: "costCell",
      renderCell: (params) => (
        <Typography color={colors.greenAccent[500]}>
          ${params.row.cost}
        </Typography>
      )
    },
    {
      field: "date",
      headerName: "Date",
      flex: 1,
    },
  ];

  return (
    <Box m="20px">
      <Header title="INVOICES" subtitle="List of Invoice Balances" />
      <Box
        m="40px 0 0 0"
        height="75vh"
        sx={{
          // Remove grid root and cell borders
          "& .MuiDataGrid-root": {
            border: "none",
          },
          "& .MuiDataGrid-cell": {
            border: "none",
          },

          // Remove column separators between headers/cells
          "& .MuiDataGrid-columnSeparator": {
            display: "none",
          },

          // Remove row borders if any theme adds them
          "& .MuiDataGrid-row": {
            border: "none",
          },

          // Remove the container/footer borders
          "& .MuiDataGrid-footerContainer": {
            borderTop: "none",
            backgroundColor: colors.blueAccent[700],
          },

          // Remove the content padding outline that can look like a border
          "& .MuiDataGrid-virtualScrollerContent": {
            border: "none",
            padding: 0,
            margin: 0,
          },

          // Optional: ensure the main scroller has no borders
          "& .MuiDataGrid-virtualScroller": {
            border: "none",
            backgroundColor: colors.primary[400],
          },

          // If you still see a right-edge line, hide the last column separator:
          "& .MuiDataGrid-columnHeader:has(+ .MuiDataGrid-columnHeader--last)": {
            borderRight: "none",
          },
           // Header container background
          "& .MuiDataGrid-columnHeaders": {
            backgroundColor: colors.blueAccent[700],
            borderBottom: "none",
          },

          // Individual header cells (keeps consistency)
          "& .MuiDataGrid-columnHeader": {
            backgroundColor: colors.blueAccent[700],
            borderBottom: "none",
          },

          // If you use pinned columns or density changes, this helps cover edge cases
          "& .MuiDataGrid-columnHeadersInner": {
            backgroundColor: colors.blueAccent[700],
          },
          "& .MuiDataGrid-cell.costCell": {
            display: "flex",
            alignItems: "center",
          },
          "& .MuiDataGrid-filler": {
            border: "none !important",
            borderColor: "transparent !important"
          },
          "& .name-column--cell": {
            color: colors.greenAccent[300],
          },
          "& .MuiCheckbox-root": {
            color: `${colors.greenAccent[200]} !important`
          }
        }}
      >
        <DataGrid
          checkboxSelection
          rows={mockDataInvoices}
          columns={columns}
        />
      </Box>
    </Box>
  );
}

export default Invoices;