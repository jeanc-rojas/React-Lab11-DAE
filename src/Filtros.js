import React from 'react';
import { Button, ButtonGroup, Stack, Typography } from '@mui/material';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';

function Filtros({ filtroActual, filtrarTareas, ordenFecha, cambiarOrden }) {
  return (
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      spacing={2}
      justifyContent="space-between"
      alignItems="center"
      sx={{ mb: 3 }}
    >
      {/* Filtros por estado */}
      <div>
        <Typography variant="caption" color="text.secondary" display="block" gutterBottom>
          Filtrar por estado:
        </Typography>
        <ButtonGroup size="small" variant="outlined">
          {["Todas", "Pendientes", "Completadas"].map((estado) => (
            <Button
              key={estado}
              variant={filtroActual === estado ? "contained" : "outlined"}
              onClick={() => filtrarTareas(estado)}
            >
              {estado}
            </Button>
          ))}
        </ButtonGroup>
      </div>

      {/* Ordenación por fecha */}
      <div>
        <Typography variant="caption" color="text.secondary" display="block" gutterBottom>
          Ordenar por fecha:
        </Typography>
        <ButtonGroup size="small" color="secondary">
          <Button
            variant={ordenFecha === "asc" ? "contained" : "outlined"}
            startIcon={<ArrowUpwardIcon />}
            onClick={() => cambiarOrden("asc")}
          >
            Antiguas
          </Button>
          <Button
            variant={ordenFecha === "desc" ? "contained" : "outlined"}
            startIcon={<ArrowDownwardIcon />}
            onClick={() => cambiarOrden("desc")}
          >
            Recientes
          </Button>
        </ButtonGroup>
      </div>
    </Stack>
  );
}

export default Filtros;
