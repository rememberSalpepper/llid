# Contexto General del Caso Lidl Chile

## 1. Resumen del caso

El caso academico plantea la llegada de `Lidl` a Chile tras la compra de la cadena `Unimarc`. A partir de eso, el gerente solicita una solucion urgente en distintas etapas:

1. Crear una pagina web en `HTML` para centralizar acceso documental.
2. Integrar una `nube hibrida` con `OneDrive` y `Google Drive` para las areas de `Ventas`, `Proveedores` y `Marketing`.
3. Mantener respaldo local de los archivos entregados en el ambiente de aprendizaje.
4. Evolucionar la solucion hacia un escenario de `Industria 4.0` con integracion de servicios y analitica operacional.
5. Diseñar una base orientada a `microservicios` para proveedores, ventas, stock y abastecimiento.

El objetivo final no es solo mostrar archivos, sino demostrar que la plataforma puede transformarse en un cliente web que consulta servicios reales, interpreta la demanda y apoya decisiones de reposicion.

## 2. Evolucion del proyecto

### Etapa 1. Repositorio comun

Se solicita una pagina web disponible el mismo dia para:

- acceso por departamento
- integracion con `OneDrive`
- integracion con `Google Drive`
- descarga de archivos Excel locales
- ejecucion en un servidor simple como `XAMPP`

### Etapa 2. Proveedores y ventas

Luego el caso evoluciona a una plataforma que debe:

- conectarse a cuatro proveedores
- revisar demanda por sucursal
- proyectar solicitudes diarias
- responder ejercicios funcionales del caso desde la documentacion, no desde la web
- dejar la base preparada para microservicios futuros

### Etapa 3. Ecosistema operacional

Se suma una tercera API para cubrir:

- estado del `Centro de Distribucion Lidl Pudahuel`
- stock actual de sucursales
- trazabilidad de despachos
- cruce entre proveedor, venta y stock local

Esta tercera etapa es la que termina de conectar el flujo completo:

`Proveedor -> CD -> Sucursal -> Venta -> Analisis de reposicion`

## 3. Requerimientos levantados

## 3.1 Requerimientos funcionales

- Mostrar acceso a `Ventas`, `Proveedores` y `Marketing`.
- Permitir configurar enlaces de `OneDrive` y `Google Drive` desde la propia interfaz.
- Mantener archivos locales descargables como respaldo.
- Consumir la API de proveedores con `Bearer Token`.
- Consumir la API de ventas con `Bearer Token`.
- Consumir la API de stock con `Bearer Token`.
- Comparar stock entre proveedores.
- Comparar ventas entre sucursales.
- Identificar comportamiento horario.
- Revisar stock del CD y de los locales.
- Consultar despachos del dia.
- Mantener los ejercicios del caso separados como material documental.

## 3.2 Requerimientos tecnicos

- Sitio en `HTML + CSS + JavaScript`.
- Despliegue simple en servidor local.
- Uso de `fetch` con autenticacion por token.
- Interfaz clara y defendible en presentacion.
- Respaldo local sin dependencia obligatoria de backend propio.
- Capacidad de consumir servicios externos desacoplados.

## 3.3 Requerimientos de negocio

- Disponer de informacion centralizada de forma inmediata.
- Soportar decisiones de abastecimiento sostenibles.
- Preparar una base para industria 4.0.
- Mostrar coherencia entre ventas, stock y abastecimiento.

## 4. APIs del caso

## 4.1 API de proveedores

- URL: `https://lorenzoc.cl/api/api.php`
- Token: `TOKEN_PROVEEDORES`
- Metodo: `GET`
- Header: `Authorization: Bearer TOKEN_PROVEEDORES`

Proveedores disponibles:

- `lacteos`
- `aves`
- `vacunos`
- `vegetales`

## 4.2 API de ventas

- URL: `https://lorenzoc.cl/api/ventas.php`
- Token: `TOKEN_VENTAS`
- Metodo: `GET`
- Header: `Authorization: Bearer TOKEN_VENTAS`

Sucursales disponibles:

- `las_condes`
- `santiago_centro`
- `renca`
- `todas`

## 4.3 API de stock

- URL: `https://www.lorenzoc.cl/api/stock.php`
- Token: `TOKEN_STOCK`
- Metodo: `GET`
- Header: `Authorization: Bearer TOKEN_STOCK`

Vistas disponibles:

- `vista=cd`
- `vista=local`
- `vista=despachos`

Casos importantes:

- estado general del CD
- inventario del dia del CD
- operaciones por turno
- stock de una o todas las sucursales
- filtro por categoria
- despachos del dia hacia locales

## 5. Lo que el proyecto necesita para funcionar perfecto

## 5.1 Minimo tecnico

- servidor local para abrir la web
- acceso a internet para consultar las APIs
- navegador moderno con soporte `fetch`
- enlaces SaaS de `OneDrive` y `Google Drive` configurados al final

## 5.2 Minimo funcional

- las tres areas deben mostrar sus botones de nube y archivo local
- las tres APIs deben responder correctamente
- el panel debe permitir consultar proveedores, ventas y stock
- los ejercicios deben poder demostrarse en vivo

## 5.3 Minimo para una buena defensa

- explicar la evolucion del caso por etapas
- diferenciar claramente cada API y su token
- mostrar que la web actua como cliente de servicios desacoplados
- explicar que la logica actual es una base para microservicios en tiempo real
- aclarar que el almacenamiento SaaS y los tokens se configuran fuera del codigo fuente

## 6. Solucion implementada en este repositorio

El proyecto fue resuelto con una estrategia pragmatica:

- `index.html`: pagina principal y dashboard
- `styles.css`: interfaz visual responsiva
- `script.js`: integracion de configuracion dinamica, APIs y graficos
- archivos `.xlsx`: respaldo local por area
- documentacion `.md`: contexto, informe, ejercicios y presentacion

## 6.1 Modulos actuales del sitio

### Portal multicloud

- Acceso por area: `Ventas`, `Proveedores`, `Marketing`.
- Configuracion local de enlaces, endpoints y tokens mediante `config.json` o `localStorage`.
- Descarga de planillas Excel locales.

### Panel de proveedores

- Consulta de los cuatro proveedores.
- Visualizacion de stock y detalle operativo.
- Resumen rapido del proveedor con mayor stock.

### Panel de ventas

- Consulta por sucursal.
- Modo hora actual.
- Modo hora especifica.
- Modo resumen del dia.
- Tabla de transacciones o resumen segun la respuesta real de la API.

### Panel de stock y logistica

- Consulta del estado del CD.
- Inventario diario del CD.
- Operaciones del turno actual.
- Turnos especificos del CD.
- Stock de sucursales.
- Filtro por categoria.
- Despachos del dia.

### Ejercicios integrados

- comparacion de stock de proveedores
- comparativo de sucursales
- analisis horario en Las Condes
- cruce demanda vs proveedor
- comparacion de capital inmovilizado por sucursal
- trazabilidad de despachos del CD
- ejercicio integrador de lacteos usando tres APIs

## 7. Como se realizo el desarrollo

## 7.1 Revision del material del ramo

Se reviso:

- el requerimiento inicial
- la continuidad del caso
- las guias de `api.php`, `ventas.php` y `stock.php`
- los archivos locales entregados
- el enfoque de microservicios esperado para la siguiente etapa

## 7.2 Construccion de la interfaz

Se opto por una `single-page app` estatica porque:

- permite una demo inmediata
- evita complejidad innecesaria en backend local
- es suficiente para presentar la capa cliente del sistema
- deja visible el flujo de consumo de APIs y analitica

## 7.3 Integracion de servicios

Cada servicio se consume por separado mediante `fetch` con `Bearer Token`.

Esto demuestra desacoplamiento entre:

- proveedores
- ventas
- stock

La interfaz centraliza el consumo y lo expone como tablero operacional.

## 7.4 Analitica aplicada

Se incorporo logica academica y defendible para:

- sumar stock disponible por proveedor
- comparar ventas entre sucursales
- revisar horas punta
- proyectar demanda diaria simple
- revisar inventario actual por sucursal
- observar valor movilizado por despachos
- responder un ejercicio integrador de cobertura en lacteos

## 8. Logica y simplificaciones usadas

La solucion es funcional, pero algunas comparaciones son deliberadamente simples porque el caso es academico y no un ERP productivo completo.

Ejemplos:

- la proyeccion diaria usa hora punta multiplicada por bloques horarios
- la comparacion proveedor vs demanda se presenta como aproximacion operacional
- el ejercicio integrador usa la informacion disponible de las tres APIs para sostener una conclusion defendible

Esto es correcto para la finalidad del ramo: explicar arquitectura, integracion y toma de decisiones basada en datos.

## 9. Estado actual del proyecto

## 9.1 Ya implementado

- portal HTML funcional
- acceso por departamentos
- respaldo local de Excel
- consumo de `api.php`
- consumo de `ventas.php`
- consumo de `stock.php`
- ejercicios del caso documentados fuera de la interfaz web
- documentacion de apoyo para informe y defensa

## 9.2 Pendiente de configurar por el usuario

- enlaces reales de `OneDrive`
- enlaces reales de `Google Drive`

Estos no bloquean el desarrollo tecnico del dashboard. Solo faltan para cerrar la parte SaaS documental antes de la entrega final.

## 10. Relacion con microservicios e Industria 4.0

Aunque la solucion corre como frontend estatico, ya queda alineada con un modelo de microservicios porque:

- proveedores es un servicio independiente
- ventas es un servicio independiente
- stock es un servicio independiente
- cada servicio tiene su propio token
- la interfaz actua como cliente consumidor
- la logica de demanda puede extraerse despues a un microservicio propio
- el futuro uso de simuladores en tiempo real encaja naturalmente sobre esta base

## 11. Como ejecutar el proyecto

```bash
python3 -m http.server 8000
```

Luego abrir:

```text
http://localhost:8000
```

## 12. Recomendaciones para la presentacion

1. Mostrar primero la necesidad inicial de nube hibrida.
2. Luego demostrar el dashboard de proveedores.
3. Despues mostrar ventas por sucursal y hora punta.
4. Continuar con el panel de stock del CD y sucursales.
5. Finalizar con los documentos de ejercicios para respaldar la capa analitica.
6. Cerrar explicando que el siguiente paso natural es conectar simuladores en tiempo real.

## 13. Conclusion

El proyecto ya no es solo una pagina de enlaces. Quedo convertido en una plataforma web academica que:

- centraliza documentacion
- integra tres APIs reales desacopladas
- soporta analisis de demanda y reposicion
- demuestra trazabilidad logistica
- deja una base solida para evolucionar a microservicios y simuladores en tiempo real

Con la configuracion final de `OneDrive` y `Google Drive`, la entrega quedara completa tanto en su parte documental como en su parte operacional.
