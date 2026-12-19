import React, { useState } from 'react';
import {
  ListItem,
  Checkbox,
  IconButton,
  TextField,
  Box,
  Typography
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';

const MAX_CARACTERES = 60;

function Tarea({ tarea, onDelete, onEdit, completada, onToggleCompletada, fechaCreacion }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(tarea);
  const [errorEdit, setErrorEdit] = useState("");

  const handleEditClick = () => {
    setEditedText(tarea);
    setErrorEdit("");
    setIsEditing(true);
  };

  const handleSaveClick = () => {
    const textoLimpio = editedText.trim();
    if (textoLimpio === "") {
      setErrorEdit("No puede estar vacía.");
      return;
    }
    if (textoLimpio.length > MAX_CARACTERES) {
      setErrorEdit(`Máximo ${MAX_CARACTERES} caracteres.`);
      return;
    }
    onEdit(textoLimpio);
    setIsEditing(false);
    setErrorEdit("");
  };

  const handleCancelClick = () => {
    setEditedText(tarea);
    setErrorEdit("");
    setIsEditing(false);
  };

  const fechaFormateada = new Date(fechaCreacion).toLocaleString('es-PE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <ListItem
      divider
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        bgcolor: completada ? 'action.hover' : 'background.paper',
        borderRadius: 1,
        mb: 0.5
      }}
    >
      <Checkbox checked={completada} onChange={onToggleCompletada} color="success" />

      {isEditing ? (
        <Box sx={{ display: 'flex', flexGrow: 1, alignItems: 'flex-start', gap: 1 }}>
          <TextField
            fullWidth
            size="small"
            value={editedText}
            onChange={(e) => {
              setEditedText(e.target.value);
              if (errorEdit) setErrorEdit("");
            }}
            error={Boolean(errorEdit)}
            helperText={errorEdit}
          />
          <IconButton color="primary" onClick={handleSaveClick} title="Guardar">
            <SaveIcon />
          </IconButton>
          <IconButton color="default" onClick={handleCancelClick} title="Cancelar">
            <CancelIcon />
          </IconButton>
        </Box>
      ) : (
        <>
          <Box sx={{ flexGrow: 1 }}>
            <Typography
              variant="body1"
              sx={{
                textDecoration: completada ? 'line-through' : 'none',
                color: completada ? 'text.secondary' : 'text.primary',
                wordBreak: 'break-word'
              }}
            >
              {tarea}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Creada: {fechaFormateada}
            </Typography>
          </Box>
          <IconButton color="primary" onClick={handleEditClick} title="Editar">
            <EditIcon />
          </IconButton>
          <IconButton color="error" onClick={onDelete} title="Eliminar">
            <DeleteIcon />
          </IconButton>
        </>
      )}
    </ListItem>
  );
}

export default Tarea;
