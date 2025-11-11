"use client";

import { useState } from "react";
import { styled } from "@mui/material/styles";
import {
  Box,
  Container,
  TextField,
  Button,
  Typography,
  Paper,
  Grid,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: "#fff",
  ...theme.typography.body2,
  padding: theme.spacing(2),
  textAlign: "center",
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles("dark", {
    backgroundColor: "#1A2027",
  }),
}));

export default function Busca() {
  const [cep, setCep] = useState("");

  const handleSearch = () => {
    if (!cep) {
      alert("Por favor, insira um CEP válido!");
      return;
    }
    console.log("Buscando informações para o CEP:", cep);
  };

  return (
    <Container maxWidth="md" sx={{ mt: 8 }}>
      <Paper
        elevation={4}
        sx={{
          p: 4,
          borderRadius: 3,
          background: "linear-gradient(145deg, #f5f5f5, #ffffff)",
        }}
      >
        <Box sx={{ flexGrow: 1 }}>
          <Grid container spacing={3} justifyContent="center">
            {/* Cabeçalho */}
            <Grid size={12}>
              <Typography
                variant="h4"
                component="h1"
                align="center"
                fontWeight={600}
                gutterBottom
              >
                Busca de CEP
              </Typography>
              <Typography
                variant="body1"
                align="center"
                color="text.secondary"
                sx={{ mb: 3 }}
              >
                Nesta página, você pode buscar informações sobre um CEP
                brasileiro.
              </Typography>
            </Grid>

            {/* Campo de entrada */}
            <Grid size={{ xs: 12, sm: 8, md: 6 }}>
              <TextField
                fullWidth
                label="Digite o CEP"
                variant="outlined"
                value={cep}
                onChange={(e) => setCep(e.target.value)}
                inputProps={{ maxLength: 9 }}
              />
            </Grid>

            {/* Botão de busca */}
            <Grid size={{ xs: 12, sm: 4, md: 3 }}>
              <Button
                fullWidth
                variant="contained"
                color="primary"
                size="large"
                startIcon={<SearchIcon />}
                onClick={handleSearch}
                sx={{
                  height: "100%",
                  textTransform: "none",
                  fontWeight: 600,
                }}
              >
                Buscar
              </Button>
            </Grid>

            {/* Área informativa */}
            <Grid size={12}>
              <Item
                sx={{
                  mt: 4,
                  borderRadius: 2,
                  backgroundColor: "#fafafa",
                }}
              >
                <Typography variant="subtitle1" color="text.secondary">
                  🔍 Digite um CEP acima e clique em <strong>Buscar</strong>{" "}
                  para ver as informações.
                </Typography>
              </Item>
            </Grid>
          </Grid>
        </Box>
      </Paper>
    </Container>
  );
}
