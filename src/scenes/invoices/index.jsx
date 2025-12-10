import { Box, Typography, useTheme } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { tokens } from "../../theme";
import { mockDataInvoices } from "../../data/mockData";
import Header from "../../components/Header";

const Invoices = () => {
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

      renderCell: (params) => (
        <Typography color={colors.greenAccent[500]}>
          ${params.row.cost}
        </Typography>
      ),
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
          "& .MuiDataGrid-root": {
            border: "none",
            backgroundColor: "#141c2e",
          },
          "& .MuiDataGrid-cell": {
            border: "none",
            backgroundColor: "#141c2e",
            alignContent: "center",
          },
          "& .MuiDataGrid-columnHeaders": {
            backgroundColor: "#141c2e",
            borderBottom: "none ",
          },
          "& .MuiDataGrid-virtualScroller": {
            backgroundColor: "#141c2e",
          },
          "& .MuiDataGrid-footerContainer": {
            border: "none",
            backgroundColor: colors.blueAccent[700],
          },

          "& .MuiDataGrid-columnSeparator": {
            display: "none !important", // 🔹 يشيل الخطوط الرأسية بين الأعمدة
          },
          "& .MuiDataGrid-row": {
            border: "none !important",
            backgroundColor: "#141c2e !important",
          },
          "& .MuiDataGrid-row:hover": {
            backgroundColor: "#1b2438 !important", // لون خفيف عند hover
          },
          "& .MuiCheckbox-root": {
            color: `${colors.greenAccent[200]} !important`,
          },
        }}
      >
        <DataGrid checkboxSelection rows={mockDataInvoices} columns={columns} />
      </Box>
    </Box>
  );
};

export default Invoices;
