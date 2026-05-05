# PPT - Proyecto Lidl Chile

## Diapositiva 1 - Titulo

**Proyecto Lidl Chile**

Nube hibrida, integracion API y analisis de demanda para abastecimiento.

## Diapositiva 2 - Contexto del problema

Lidl Chile necesitaba:

- centralizar informacion de `Ventas`, `Proveedores` y `Marketing`
- compartir archivos en una `nube hibrida`
- disponer de acceso rapido para revision gerencial
- evolucionar luego hacia una solucion de `Industria 4.0`

## Diapositiva 3 - Primer requerimiento

Se solicito desarrollar una pagina web HTML que permitiera:

- acceso por departamentos
- uso de `OneDrive` y `Google Drive`
- visualizacion de archivos entregados en el ambiente de aprendizaje
- una solucion simple, funcional y demostrable el mismo dia

## Diapositiva 4 - Solucion de la primera etapa

Se desarrollo un portal web con:

- seccion `Ventas`
- seccion `Proveedores`
- seccion `Marketing`
- botones para `OneDrive`
- botones para `Google Drive`
- descarga de archivos Excel locales

Resultado:

- informacion centralizada
- acceso rapido
- respaldo local
- interfaz simple y funcional

## Diapositiva 5 - Evolucion del caso

Despues, el caso se amplio hacia `Industria 4.0`.

Ahora Lidl queria:

- acceder a informacion de 4 proveedores
- revisar la demanda basada en ventas
- proyectar solicitudes diarias de productos
- preparar una base para futuros microservicios en tiempo real

## Diapositiva 6 - Requerimientos de la segunda etapa

El sistema debia permitir:

- acceso validado mediante `Bearer Token`
- consulta de proveedores:
  - lacteos
  - aves
  - vacunos
  - vegetales
- consulta de ventas por sucursal:
  - Las Condes
  - Santiago Centro
  - Renca
- cruce entre demanda y stock disponible

## Diapositiva 7 - APIs utilizadas

**API Proveedores**

- URL: `https://lorenzoc.cl/api/api.php`
- Token: `TOKEN_PROVEEDORES`
- Metodo: `GET`

**API Ventas**

- URL: `https://lorenzoc.cl/api/ventas.php`
- Token: `TOKEN_VENTAS`
- Metodo: `GET`

## Diapositiva 8 - Consultas realizadas

Consultas principales a proveedores:

```bash
curl -H "Authorization: Bearer TOKEN_PROVEEDORES" "https://lorenzoc.cl/api/api.php?proveedor=lacteos"
curl -H "Authorization: Bearer TOKEN_PROVEEDORES" "https://lorenzoc.cl/api/api.php?proveedor=aves"
curl -H "Authorization: Bearer TOKEN_PROVEEDORES" "https://lorenzoc.cl/api/api.php?proveedor=vacunos"
curl -H "Authorization: Bearer TOKEN_PROVEEDORES" "https://lorenzoc.cl/api/api.php?proveedor=vegetales"
```

Consultas principales a ventas:

```bash
curl -H "Authorization: Bearer TOKEN_VENTAS" "https://lorenzoc.cl/api/ventas.php?sucursal=todas&resumen=1"
curl -H "Authorization: Bearer TOKEN_VENTAS" "https://lorenzoc.cl/api/ventas.php?sucursal=las_condes&hora=8"
curl -H "Authorization: Bearer TOKEN_VENTAS" "https://lorenzoc.cl/api/ventas.php?sucursal=las_condes&hora=13"
curl -H "Authorization: Bearer TOKEN_VENTAS" "https://lorenzoc.cl/api/ventas.php?sucursal=las_condes&hora=19"
curl -H "Authorization: Bearer TOKEN_VENTAS" "https://lorenzoc.cl/api/ventas.php?sucursal=las_condes&hora=14"
curl -H "Authorization: Bearer TOKEN_VENTAS" "https://lorenzoc.cl/api/ventas.php?sucursal=santiago_centro&hora=14"
curl -H "Authorization: Bearer TOKEN_VENTAS" "https://lorenzoc.cl/api/ventas.php?sucursal=renca&hora=14"
```

## Diapositiva 9 - Como lo construimos

Tecnologias utilizadas:

- `HTML`
- `CSS`
- `JavaScript`
- servidor local con `python3 -m http.server 8000`

Pasos realizados:

1. revisar PPT, Excel y guias API
2. crear portal multicloud
3. integrar consumo real de APIs
4. construir dashboard con analisis
5. documentar los ejercicios del caso fuera de la web

## Diapositiva 10 - Funcionalidades implementadas

La solucion final permite:

- abrir OneDrive y Google Drive por area
- descargar archivos locales
- cargar los 4 proveedores
- consultar ventas por sucursal y por hora
- comparar sucursales
- consultar stock y logistica desde el panel operacional
- estimar demanda y reposicion

## Diapositiva 11 - Analisis de negocio

Se implemento un cruce simple de demanda vs stock:

- se observa la demanda en la hora punta de las `14:00`
- se agrupa la venta por proveedor
- se proyecta una demanda diaria simple
- se compara con el stock disponible

Esto permite responder si:

- el stock es suficiente
- hace falta reponer
- que proveedor tiene mayor riesgo de quiebre

## Diapositiva 12 - Relacion con Industria 4.0

La solucion se relaciona con Industria 4.0 porque:

- integra servicios independientes
- usa datos reales y actualizados
- permite decisiones basadas en informacion
- prepara la base para microservicios futuros
- conecta documentacion, ventas y abastecimiento

## Diapositiva 13 - Resultados obtenidos

Se logro:

- una web simple y funcional
- una nube hibrida operativa
- integracion con APIs reales
- visualizacion de proveedores y ventas
- ejercicios documentados como respaldo academico
- material listo para presentacion y defensa

## Diapositiva 14 - Conclusion

El proyecto Lidl Chile resolvio dos necesidades:

1. centralizar informacion documental mediante nube hibrida
2. evolucionar hacia un modelo de analisis operativo con APIs y demanda

La solucion es:

- simple
- funcional
- defendible
- escalable a una futura arquitectura de microservicios

## Diapositiva 15 - Cierre oral sugerido

"Primero resolvimos la necesidad de centralizar archivos entre areas usando OneDrive y Google Drive. Luego ampliamos la solucion hacia un dashboard que consume APIs reales de proveedores y ventas para comparar stock, analizar la demanda y apoyar el abastecimiento de Lidl Chile." 
