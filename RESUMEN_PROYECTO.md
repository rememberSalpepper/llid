# Resumen del Proyecto Lidl Chile

## Que era el caso

Lidl compro Unimarc y necesitaba una solucion rapida para dos cosas:

1. Centralizar archivos de Ventas, Proveedores y Marketing en una nube compartida.
2. Integrar datos operacionales de proveedores, ventas y stock para tener visibilidad del negocio.

El escenario es academico pero la solucion funciona con APIs reales y datos en tiempo real.

## Que hicimos

Construimos un dashboard web que resuelve ambas necesidades en una sola plataforma:

### Portal multicloud

Cada departamento (Ventas, Proveedores, Marketing) tiene acceso directo a:

- OneDrive (nube corporativa Microsoft)
- Google Drive (nube colaborativa Google)
- Archivo Excel local como respaldo

Los enlaces se configuran desde la interfaz o desde `config.json`. No quedan enlaces ni tokens reales dentro del codigo fuente.

### Panel de proveedores

Consulta en vivo a 4 APIs de proveedores (lacteos, aves, vacunos, vegetales). Muestra stock disponible, produccion del dia, lotes y atributos de calidad por producto. Incluye grafico comparativo de stock.

### Panel de ventas

Consulta ventas por sucursal (Las Condes, Santiago Centro, Renca) en tres modos:

- Hora actual
- Hora especifica (permite elegir entre 08 y 19)
- Resumen del dia

Muestra transacciones, venta total, ticket promedio, top productos y grafico comparativo cuando se consultan todas las sucursales.

### Panel de stock y logistica

Cubre el flujo completo del centro de distribucion:

- Estado del CD Pudahuel (turno activo, encargado, foco operacional)
- Inventario del dia con alertas y porcentaje de capacidad
- Operaciones del turno (recepciones, despachos, transferencias)
- Stock actual por sucursal con filtro por categoria
- Despachos del dia con trazabilidad y guias

## Tecnologia usada

- HTML + CSS + JavaScript (frontend estatico)
- 3 APIs REST con autenticacion Bearer Token
- Chart.js para graficos
- `config.json` opcional y `localStorage` para configuracion local
- Servidor local con `python3 -m http.server 8000`

## Donde entra OneDrive y Google Drive

Las APIs cubren datos operacionales (stock, ventas, despachos). Pero un supermercado tambien maneja documentos que no vienen de ninguna API: contratos, certificados sanitarios, disenos de campana, ordenes de compra, reportes PDF, actas de reunion.

Las APIs resuelven la operacion. Las nubes resuelven la documentacion. El dashboard conecta ambos mundos.

| Area | Que va a la nube | Por que no esta en la API |
|---|---|---|
| Ventas | Contratos, metas, reportes mensuales | Son documentos de gestion, no datos transaccionales |
| Proveedores | Ordenes de compra, certificados, convenios | Son archivos legales y administrativos |
| Marketing | Disenos, fotos, calendarios, presupuestos | Son archivos creativos y de planificacion |

### Rol de cada nube

- **OneDrive** (Microsoft 365): nube corporativa. Control de acceso por usuario, versionado, auditoria. Para documentos oficiales que requieren permisos estrictos.
- **Google Drive**: nube colaborativa. Edicion en tiempo real, acceso desde cualquier dispositivo. Para documentos de trabajo compartido.
- **Servidor local**: respaldo. Archivos Excel disponibles sin conexion a internet.

### Como se configuran

Los enlaces de las carpetas compartidas se cargan desde el panel `Configuracion` o desde un archivo `config.json` creado a partir de `config.example.json`. Cada boton del dashboard abre directamente la carpeta correspondiente en una pestana nueva. El detalle paso a paso esta en `INTEGRACION_NUBES.md`.

## Por que nube hibrida

| Capa | Servicio | Proposito |
|---|---|---|
| Corporativa | OneDrive | Documentos oficiales con control de acceso y auditoria |
| Colaborativa | Google Drive | Archivos de trabajo con edicion en tiempo real |
| Local | Servidor XAMPP / Python | Respaldo sin dependencia de internet |

Es hibrida porque:

- Usa dos proveedores cloud distintos (Microsoft y Google), cada uno con un rol especifico
- Mantiene respaldo local para continuidad operacional
- La caida de un servicio no detiene la operacion

Si OneDrive falla, Google Drive sigue disponible. Si ambas nubes fallan, los archivos locales siguen accesibles. Si el servidor local falla, ambas nubes siguen operando desde cualquier navegador. Eso es resiliencia.

## Como esto puede ser un sistema real

La arquitectura ya esta pensada para produccion:

- Cada API (proveedores, ventas, stock) funciona como un microservicio independiente con token configurado fuera del codigo
- El dashboard actua como cliente consumidor que no depende de la logica interna de cada servicio
- Los datos son reales y cambian dia a dia

Para pasar a produccion se necesitaria:

1. **Base de datos propia**: reemplazar las APIs externas por servicios conectados a una base de datos PostgreSQL o similar
2. **Autenticacion de usuarios**: agregar login con roles (gerente, bodeguero, vendedor)
3. **Alertas automaticas**: notificar cuando un producto baje del umbral de stock
4. **Historico**: guardar consultas para analisis de tendencia
5. **API gateway**: centralizar los tres servicios detras de un punto de entrada unico

## Que se deberia mejorar

| Area | Mejora | Impacto |
|---|---|---|
| Seguridad | Tokens dinamicos en vez de fijos | Evita acceso no autorizado |
| Datos | Historico de consultas | Permite analisis de tendencia y prediccion |
| UX | Login por usuario | Cada area ve solo su informacion |
| Integracion | Webhook para alertas de stock bajo | Reposicion automatica |
| Infraestructura | Deploy en cloud (AWS, Azure o GCP) | Disponibilidad 24/7 sin servidor local |
| Reportes | Exportar tablas a PDF o Excel | Facilita reporteria gerencial |

## Estructura del proyecto

```
index.html                  → Dashboard principal
styles.css                  → Interfaz visual
script.js                   → Logica de APIs, graficos y configuracion dinamica
config.example.json         → Plantilla de configuracion sin secretos
ventas_clientes_2025.xlsx   → Respaldo local Ventas
proveedores_supermercado_2025.xlsx → Respaldo local Proveedores
marketing_lidl_2025.xlsx    → Respaldo local Marketing
RESUMEN_PROYECTO.md         → Este documento
INTEGRACION_NUBES.md        → Guia de integracion OneDrive y Google Drive
```

## Como ejecutar

```bash
python3 -m http.server 8000
```

Abrir `http://localhost:8000` en el navegador.
