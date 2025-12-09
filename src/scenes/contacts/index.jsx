import { Box } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { tokens } from "../../theme";
import { mockDataContacts } from "../../data/mockData";
import Header from "../../components/Header";
import { useTheme } from "@mui/material";

const Contacts = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  const columns = [
    { field: "id", headerName: "ID", fkex: 0.5 },
    { field: "registrarID", headerName: "Registrar ID" },
    {
      field: "name",
      headerName: "Name",
      flex: 1,
      cellClassName: "name-column--cell",
    },
    {
      field: "age",
      headerName: "Age",
      type: "number",
      headerAlign: "left",
      align: "left",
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
      field: "address",
      headerName: "Address",
      flex: 1,
    },
    {
      field: "city",
      headerName: "City",
      flex: 1,
    },
    {
      field: "zipCode",
      headerName: "Zip Code",
      flex: 1,
    },
  ];

  return (
    <Box m="20px">
      <Header title="CONTACTS" subtitle="List of Contacts for Future Reference" />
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
          "& .MuiDataGrid-cell.access-cell": {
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
          "& .MuiDataGrid-toolbarContainer .MuiButton-text": {
            color: `${colors.grey[100]} !important`
          }
        }}
      >
        <DataGrid
          rows={mockDataContacts}
          columns={columns}
        />
      </Box>
    </Box>
  );
}

export default Contacts;