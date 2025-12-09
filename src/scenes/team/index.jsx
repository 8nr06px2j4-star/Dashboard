import { Box, Typography, useTheme } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { tokens } from "../../theme";
import { mockDataTeam } from "../../data/mockData";
import AdminPanelSettingsOutlinedIcon from '@mui/icons-material/AdminPanelSettingsOutlined';
import LockOpenOutlinedIcon from '@mui/icons-material/LockOpenOutlined';
import SecurityOutlinedIcon from '@mui/icons-material/SecurityOutlined';
import Header from "../../components/Header";

const Team = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  const columns = [
    { field: "id", headerName: "ID" },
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
      field: "access",
      headerName: "Access Level",
      flex: 1,
      cellClassName: "access-cell",
      renderCell: ({ row: { access }}) => {
        return (
          <Box
            width="60%"
            m="0 auto"
            p="5px"
            display="flex"
            justifyContent="center"
            backgroundColor={
              access === "admin"
                ? colors.greenAccent[600]
                : colors.greenAccent[700]
            }
            borderRadius="4px"
          >
            {access === "admin" && <AdminPanelSettingsOutlinedIcon />}
            {access === "manager" && <SecurityOutlinedIcon />}
            {access === "user" && <LockOpenOutlinedIcon />}
            <Typography color={colors.grey[100]} sx={{ ml: "5px" }}>
              {access}
            </Typography>
          </Box>
        );
      }
    },
  ];

  return (
    <Box m="20px">
      <Header title="TEAM" subtitle="Managing the Team Members" />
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
        }}
      >
        <DataGrid
          rows={mockDataTeam}
          columns={columns}
          rowHeight={50}
        />
      </Box>
    </Box>
  );
}

export default Team;