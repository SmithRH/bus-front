import { useEffect, useState } from "react";
import type { Bus, PageResponse } from "../api/busApi";
import { getBuses, getBusById } from "../api/busApi";
import BusTable from "../componentes/busTable";

const BusPage: React.FC = () => {
  const [buses, setBuses] = useState<Bus[]>([]);
  const [pageInfo, setPageInfo] = useState<PageResponse<Bus> | null>(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);

  useEffect(() => {
    setLoading(true);
    getBuses(page, 5)
      .then((data) => {
        setBuses(data.content);
        setPageInfo(data);
      })
      .finally(() => setLoading(false));
  }, [page]);

  const handleSelectBus = async (id: number) => {
    try {
      const bus = await getBusById(id);
      alert(
        `Bus ${bus.numeroBus}\nPlaca: ${bus.placa}\nMarca: ${bus.marca.nombre}\nActivo: ${bus.activo}`
      );
    } catch {
      alert("Error al obtener detalle del bus");
    }
  };

  if (loading) return <p>Cargando buses</p>;

  return (
    <div>
      <h1>Lista de Buses</h1>
      <BusTable buses={buses} onSelectBus={handleSelectBus} />

      {/* Paginación */}
      {pageInfo && (
        <div style={{ marginTop: "20px" }}>
          <button onClick={() => setPage((p) => Math.max(p - 1, 0))} disabled={page === 0}>
            Anterior
          </button>
          <span style={{ margin: "0 10px" }}>
            Página {pageInfo.number + 1} de {pageInfo.totalPages}
          </span>
          <button
            onClick={() => setPage((p) => (p < pageInfo.totalPages - 1 ? p + 1 : p))}
            disabled={page >= pageInfo.totalPages - 1}
          >
            Siguiente
          </button>
        </div>
      )}
    </div>
  );
};

export default BusPage;
