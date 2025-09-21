import React from "react";
import type { Bus } from "../api/busApi";

interface BusTableProps {
  buses: Bus[];
  onSelectBus: (id: number) => void;
}

const BusTable: React.FC<BusTableProps> = ({ buses, onSelectBus }) => {
  return (
    <table border={1} cellPadding={8} style={{ marginTop: "20px", width: "100%" }}>
      <thead>
        <tr>
          <th>ID</th>
          <th>Número de Bus</th>
          <th>Placa</th>
          <th>fecha de creación</th>
          <th>Características</th>
          <th>Marca</th>
          <th>Activo</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {buses.map((bus) => (
          <tr key={bus.id}>
            <td>{bus.id}</td>
            <td>{bus.numeroBus}</td>
            <td>{bus.placa}</td>
            <td>{bus.fechaCreacion}</td>
            <td>{bus.caracteristicas}</td>
            <td>{bus.marca.nombre}</td>
            <td>{bus.activo ? "Sí" : "No"}</td>
            <td>
              <button onClick={() => onSelectBus(bus.id)}>Ver mas por /id</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default BusTable;
