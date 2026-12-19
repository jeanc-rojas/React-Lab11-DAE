import React from 'react';
import { List, Typography } from '@mui/material';
import Tarea from './Tarea';

function ListaTareas({ tareas, eliminarTarea, editarTarea, toggleCompletada }) {
  if (tareas.length === 0) {
    return (
      <Typography variant="body2" color="text.secondary" align="center" sx={{ py: 4 }}>
        No hay tareas para mostrar en esta vista.
      </Typography>
    );
  }

  return (
    <List disablePadding>
      {tareas.map((tarea) => (
        <Tarea
          key={tarea.id}
          tarea={tarea.texto}
          completada={tarea.completada}
          fechaCreacion={tarea.fechaCreacion}
          onDelete={() => eliminarTarea(tarea.id)}
          onEdit={(nuevoTexto) => editarTarea(tarea.id, nuevoTexto)}
          onToggleCompletada={() => toggleCompletada(tarea.id)}
        />
      ))}
    </List>
  );
}

export default ListaTareas;
