// src/App.js
import React, { useState } from 'react';
import {
  Container,
  Paper,
  Typography,
  Divider,
  CssBaseline,
  Box
} from '@mui/material';
import TareaForm from './TareaForm';
import ListaTareas from './ListaTareas';
import Filtros from './Filtros';

function App() {
  const [tareas, setTareas] = useState([]);
  const [filtro, setFiltro] = useState("Todas");
  const [ordenFecha, setOrdenFecha] = useState("desc"); // 'desc' = recientes, 'asc' = antiguas

  const agregarTarea = (texto) => {
    const nuevaTarea = {
      id: Date.now(),
      texto,
      completada: false,
      fechaCreacion: Date.now()
    };
    setTareas([...tareas, nuevaTarea]);
  };

  const eliminarTarea = (id) => {
    setTareas(tareas.filter((tarea) => tarea.id !== id));
  };

  const editarTarea = (id, nuevoTexto) => {
    setTareas(
      tareas.map((tarea) =>
        tarea.id === id ? { ...tarea, texto: nuevoTexto } : tarea
      )
    );
  };

  const toggleCompletada = (id) => {
    setTareas(
      tareas.map((tarea) =>
        tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea
      )
    );
  };

  const filtrarTareas = (nuevoFiltro) => {
    setFiltro(nuevoFiltro);
  };

  const cambiarOrden = (nuevoOrden) => {
    setOrdenFecha(nuevoOrden);
  };

  // 1. Filtrado por estado
  let tareasProcesadas = tareas.filter((tarea) => {
    if (filtro === "Pendientes") return !tarea.completada;
    if (filtro === "Completadas") return tarea.completada;
    return true;
  });

  // 2. Ordenación por fecha de creación
  tareasProcesadas = [...tareasProcesadas].sort((a, b) => {
    return ordenFecha === "asc"
      ? a.fechaCreacion - b.fechaCreacion
      : b.fechaCreacion - a.fechaCreacion;
  });

  return (
    <Box sx={{ bgcolor: '#f4f6f8', minHeight: '100vh', py: 5 }}>
      <CssBaseline />
      <Container maxWidth="md">
        <Paper elevation={3} sx={{ p: { xs: 2, sm: 4 }, borderRadius: 2 }}>
          <Typography variant="h4" component="h1" align="center" fontWeight="bold" gutterBottom>
            Lista de Tareas
          </Typography>
          <Typography variant="body2" color="text.secondary" align="center" sx={{ mb: 3 }}>
            Total: {tareas.length} | Completadas: {tareas.filter((t) => t.completada).length}
          </Typography>

          <TareaForm agregarTarea={agregarTarea} />

          <Filtros
            filtroActual={filtro}
            filtrarTareas={filtrarTareas}
            ordenFecha={ordenFecha}
            cambiarOrden={cambiarOrden}
          />

          <Divider sx={{ mb: 2 }} />

          <ListaTareas
            tareas={tareasProcesadas}
            eliminarTarea={eliminarTarea}
            editarTarea={editarTarea}
            toggleCompletada={toggleCompletada}
          />
        </Paper>
      </Container>
    </Box>
  );
}

export default App;
