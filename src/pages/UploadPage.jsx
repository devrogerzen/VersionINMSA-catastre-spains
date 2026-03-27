import React, { useState, useRef } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import "./UploadPage.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export const UploadPage = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef(null);

  const handleFile = (selected) => {
    if (selected && selected.name.endsWith(".xml")) {
      setFile(selected);
    } else if (selected) {
      Swal.fire({ icon: "warning", title: "Archivo inválido", text: "Solo se aceptan archivos .xml" });
    }
  };

  const handleFileChange = (e) => handleFile(e.target.files[0]);

  const handleDragOver = (e) => { e.preventDefault(); setDragging(true); };
  const handleDragLeave = () => setDragging(false);
  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      Swal.fire({ icon: "warning", title: "Sin archivo", text: "Selecciona un archivo XML antes de enviar." });
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    setLoading(true);

    try {
      const response = await axios.post(`${API_URL}/upload`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      Swal.fire({ icon: "success", title: "Archivo enviado", text: response.data });
    } catch (error) {
      console.error("Error al enviar el archivo", error);
      Swal.fire({ icon: "error", title: "Error", text: "Ocurrió un error al enviar el archivo. Verifica que el servidor esté activo." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="upload-page">
      <div className="upload-card">
        {/* Header de la card */}
        <div className="upload-card__header">
          <div className="upload-card__icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14,2 14,8 20,8"/>
              <line x1="12" y1="18" x2="12" y2="12"/>
              <line x1="9" y1="15" x2="15" y2="15"/>
            </svg>
          </div>
          <div>
            <h1 className="upload-card__title">Carga Masiva XML</h1>
            <p className="upload-card__subtitle">Ingesta de referencias catastrales al sistema</p>
          </div>
        </div>

        {/* Info banner */}
        <div className="upload-info-banner">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          <span>El procesamiento es asíncrono. Cada referencia requiere ~70 segundos de delay para evitar bloqueos del servidor Catastro España. Las peticiones deben originarse desde España.</span>
        </div>

        <form onSubmit={handleSubmit} className="upload-form">
          {/* Drop zone */}
          <div
            className={`upload-dropzone ${dragging ? "upload-dropzone--active" : ""} ${file ? "upload-dropzone--has-file" : ""}`}
            onClick={() => inputRef.current?.click()}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <input
              ref={inputRef}
              type="file"
              accept=".xml"
              onChange={handleFileChange}
              style={{ display: "none" }}
            />

            {file ? (
              <div className="upload-dropzone__file">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: "var(--success)" }}>
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14,2 14,8 20,8"/>
                </svg>
                <div>
                  <div className="upload-dropzone__filename">{file.name}</div>
                  <div className="upload-dropzone__filesize">{(file.size / 1024).toFixed(1)} KB — listo para enviar</div>
                </div>
                <button
                  type="button"
                  className="upload-dropzone__clear"
                  onClick={(e) => { e.stopPropagation(); setFile(null); if (inputRef.current) inputRef.current.value = ""; }}
                >
                  ✕
                </button>
              </div>
            ) : (
              <div className="upload-dropzone__placeholder">
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="16 16 12 12 8 16"/>
                  <line x1="12" y1="12" x2="12" y2="21"/>
                  <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/>
                </svg>
                <div className="upload-dropzone__label">Arrastra tu archivo XML aquí</div>
                <div className="upload-dropzone__hint">o haz clic para seleccionar — solo archivos .xml</div>
              </div>
            )}
          </div>

          {/* Formato esperado */}
          <div className="upload-format">
            <div className="upload-format__title">Formato XML esperado</div>
            <pre className="upload-format__code">{`<LISTADATOS xmlns="http://www.catastro.meh.es/">
  <DAT><RC>2652306VK4725D</RC><PRO>28</PRO><MUN>79</MUN></DAT>
  <DAT><RC>2652304VK4725D</RC>...</DAT>
</LISTADATOS>`}</pre>
          </div>

          {/* Submit */}
          <button type="submit" className="upload-submit" disabled={loading || !file}>
            {loading ? (
              <>
                <span className="upload-submit__spinner" />
                Enviando al servidor...
              </>
            ) : (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
                Enviar XML
              </>
            )}
          </button>
        </form>
      </div>
    </main>
  );
};
