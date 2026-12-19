import React, { useState } from 'react';
import { TextField, Button, Box } from '@mui/material';
import AddTaskIcon from '@mui/icons-material/AddTask';

const MAX_CARACTERES = 60;

function TareaForm({ agregarTarea }) {
  const [texto, setTexto] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const textoLimpio = texto.trim();

    if (textoLimpio === "") {
      setError("La tarea no puede estar vacía ni contener solo espacios.");
      return;
    }

    if (textoLimpio.length > MAX_CARACTERES) {
      setError(`La tarea no puede superar los ${MAX_CARACTERES} caracteres.`);
      return;
    }

    agregarTarea(textoLimpio);
    setTexto("");
    setError("");
  };

  const handleChange = (e) => {
    setTexto(e.target.value);
    if (error) setError(""); // limpia el error en cuanto el usuario escribe
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start', mb: 3 }}
    >
      <TextField
        fullWidth
        size="small"
        label="Nueva tarea"
        placeholder="Escribe una tarea..."
        value={texto}
        onChange={handleChange}
        error={Boolean(error)}
        helperText={error || `${texto.length}/${MAX_CARACTERES} caracteres`}
      />
      <Button
        type="submit"
        variant="contained"
        color="primary"
        startIcon={<AddTaskIcon />}
        sx={{ height: 40, whiteSpace: 'nowrap' }}
      >
        Agregar
      </Button>
    </Box>
  );
}

export default TareaForm;
