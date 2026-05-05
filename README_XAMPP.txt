IMPLEMENTACION RAPIDA CON PYTHON O XAMPP

OPCION 1: PYTHON

1. Abrir una terminal dentro de esta carpeta.

2. Ejecutar:
   python3 -m http.server 8000

3. Abrir en el navegador:
   http://localhost:8000

OPCION 2: XAMPP

1. Copiar toda esta carpeta dentro de:
   C:\xampp\htdocs\lidl-multicloud

2. Iniciar Apache en XAMPP.

3. Abrir en el navegador:
   http://localhost/lidl-multicloud/

4. Abrir la seccion "Configuracion".

5. Pegar endpoints, tokens y enlaces compartidos de OneDrive y Google Drive para:
   - Ventas
   - Proveedores
   - Marketing

6. Guardar la configuracion local o crear un archivo config.json a partir de config.example.json.

7. Probar que cada boton abra la nube correspondiente.

8. Si alguna nube falla, los archivos Excel siguen disponibles como respaldo local.

PANEL API FUNCIONAL
- Boton "Cargar 4 proveedores": consume la API real de proveedores.
- Formulario de ventas: consulta la API real de sucursales.
- Panel de stock: consulta centro de distribucion, sucursales y despachos.

CONFIGURACION
- No hay tokens ni enlaces reales dentro del codigo fuente.
- config.example.json contiene la estructura esperada sin secretos.
- config.json queda ignorado por git para uso local.

ARCHIVOS LOCALES INCLUIDOS
- ventas_clientes_2025.xlsx
- proveedores_supermercado_2025.xlsx
- marketing_lidl_2025.xlsx

NOTAS
- La configuracion guardada desde la interfaz queda en localStorage.
- Si se desea usar otro equipo para la presentacion, hay que copiar config.json o volver a configurar ese navegador.
- Las APIs remotas requieren internet para funcionar.
