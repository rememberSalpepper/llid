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

4. Hacer clic en "Configurar enlaces SaaS".

5. Pegar los enlaces compartidos de OneDrive y Google Drive para:
   - Ventas
   - Proveedores
   - Marketing

6. Probar que cada boton abra la nube correspondiente.

7. Si alguna nube falla, los archivos Excel siguen disponibles como respaldo local.

PANEL API FUNCIONAL
- Boton "Cargar 4 proveedores": consume la API real de proveedores.
- Formulario de ventas: consulta la API real de sucursales.
- Boton "Ejecutar ejercicios": resuelve comparaciones de stock, sucursales, horas punta y cruce simple demanda-stock.

TOKENS INCLUIDOS EN LA WEB
- Proveedores: lidl-proveedores-2024
- Ventas: lidl-sucursales-2024

ARCHIVOS LOCALES INCLUIDOS
- ventas_clientes_2025.xlsx
- proveedores_supermercado_2025.xlsx
- marketing_lidl_2025.xlsx

NOTAS
- Los enlaces SaaS quedan guardados en el navegador mediante localStorage.
- Si se desea usar otro equipo para la presentacion, hay que volver a pegarlos en ese navegador.
- Las APIs remotas requieren internet para funcionar.
