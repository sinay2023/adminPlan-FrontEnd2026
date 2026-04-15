// Hook de Mantenimiento: Valores de Aceptación
// NOTA: No existe un endpoint en el backend para este módulo todavía.
// Los datos mock se mantienen hasta que se cree el modelo y endpoint correspondiente.

import { useState } from "react";

export function useMantenimientoValoresAceptacion() {
  const [showAgregar, setShowAgregar] = useState(false);
  const [showEditar, setShowEditar] = useState(false);
  const [showEliminar, setShowEliminar] = useState(false);

  const [selectedItem, setSelectedItem] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 2;

  // ── DATOS MOCK (pendiente de endpoint en backend) ──────────────
  const data = [
    {
      id_valor: 1,
      edad_minima: "0, 12, 15, 18 años",
      edad_maxima: "60, 65, 70, 75 años",
      plazo_minimo: "1, 5, 10 años",
      plazo_maximo: '15, 20, 25 años, o "Alcanzada" (hasta los 60, 65, o 99 años)',
    },
  ];

  const openAgregar = () => setShowAgregar(true);

  const openEditar = (item) => {
    setSelectedItem(item);
    setShowEditar(true);
  };

  const openEliminar = (item) => {
    setSelectedItem(item);
    setShowEliminar(true);
  };

  const closeModals = () => {
    setShowAgregar(false);
    setShowEditar(false);
    setShowEliminar(false);
    setSelectedItem(null);
  };

  // Los handlers CRUD son no-operacionales hasta que exista el endpoint
  const onCrear = (formData) => { console.log("Crear valor de aceptación (pendiente de endpoint):", formData); closeModals(); };
  const onActualizar = (formData) => { console.log("Actualizar valor de aceptación (pendiente de endpoint):", formData); closeModals(); };
  const onEliminar = () => { console.log("Eliminar valor de aceptación (pendiente de endpoint)"); closeModals(); };

  return {
    data,
    currentPage,
    totalPages,
    setCurrentPage,
    openAgregar,
    openEditar,
    openEliminar,
    closeModals,
    showAgregar,
    showEditar,
    showEliminar,
    selectedItem,
    onCrear,
    onActualizar,
    onEliminar,
  };
}
