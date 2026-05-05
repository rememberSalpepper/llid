# Proximos Pasos y Escalamiento del Proyecto Lidl Chile

## 1. Objetivo de este documento

Este documento resume posibles siguientes etapas del proyecto para transformarlo desde una solucion academica funcional hacia una solucion empresarial mas completa, automatizada y desplegable en nube.

No describe cambios obligatorios para la entrega actual. Describe una hoja de ruta razonable y defendible para una evolucion futura.

## 2. En que estado esta hoy el proyecto

Actualmente el proyecto ya resuelve cuatro cosas importantes:

1. Centralizacion documental por area.
2. Integracion con nube hibrida usando `OneDrive` y `Google Drive`.
3. Consumo de APIs reales de `proveedores`, `ventas` y `stock`.
4. Analisis funcional para abastecimiento, demanda, despachos y comparativos.

En otras palabras, hoy existe una base de `frontend + integracion de servicios + documentacion + analitica simple`.

## 3. Proximos pasos funcionales

## 3.1 Alertas y notificaciones por correo

Una evolucion natural seria incorporar `notificaciones por mail` cuando ocurra alguno de estos eventos:

- stock critico en una sucursal
- proveedor con cobertura insuficiente para la demanda proyectada
- categoria con alto riesgo de quiebre
- aumento anormal de ventas por sucursal
- despacho atrasado o faltante

### Ejemplos de destinatarios

- jefe de abastecimiento
- gerencia de operaciones
- encargado de sucursal
- area de proveedores

### Ejemplo de mensaje automatico

- asunto: `Alerta Lidl Chile - Stock critico en Renca`
- contenido:
  - fecha y hora
  - sucursal afectada
  - categoria o producto
  - stock actual
  - sugerencia de reposicion

## 3.2 Ordenes de compra sugeridas o automaticas

Otra mejora empresarial real seria generar `ordenes de compra sugeridas`.

Esto podria funcionar asi:

1. El sistema revisa demanda observada.
2. Compara con stock del proveedor.
3. Cruza el estado del CD y del local.
4. Calcula una cantidad recomendada.
5. Genera una orden de compra preliminar para aprobacion.

### Nivel simple

- no compra automaticamente
- solo propone una orden de compra
- deja una tabla o documento para validacion humana

### Nivel mas avanzado

- envia una solicitud al area de abastecimiento
- genera un PDF u orden digital
- registra estado: `pendiente`, `aprobada`, `rechazada`, `emitida`

## 3.3 Reportes PDF automaticos

Esta es probablemente una de las automatizaciones mas utiles y mas faciles de defender en un escenario empresarial.

### Reportes posibles

- reporte ejecutivo diario
- reporte de abastecimiento por sucursal
- reporte de stock del CD
- reporte de alertas logisticas
- comparativo semanal de ventas y reposicion

### Que deberia incluir un PDF

- fecha y hora de generacion
- resumen ejecutivo
- tabla de ventas por sucursal
- proveedor con mayor stock
- productos en alerta
- inventario valorizado por sucursal
- conclusion simple para gerencia

### Valor empresarial

- deja evidencia formal
- permite compartir por correo
- sirve para reuniones de gerencia
- ayuda a auditoria y seguimiento

## 3.4 Historial y snapshots diarios

Hoy la solucion consulta datos en vivo. Un siguiente paso seria guardar snapshots diarios de:

- proveedores
- ventas
- stock de sucursales
- estado del CD
- despachos

Esto permitiria:

- comparar dias
- construir tendencias
- detectar patrones semanales
- justificar reposiciones con evidencia historica

## 3.5 Dashboard con KPIs persistentes

Otra mejora futura seria consolidar indicadores como:

- cobertura de demanda por proveedor
- sucursal con mayor venta del dia
- sucursal con mas capital inmovilizado
- productos en estado critico
- valor total despachado por el CD

La diferencia con el estado actual es que estos KPIs podrian guardarse y mostrarse de forma historica.

## 4. Que se podria automatizar realmente

Si se quisiera dar una respuesta corta y empresarial, las automatizaciones mas lógicas serian:

1. Correos automaticos de alerta.
2. Generacion de PDF diario para gerencia.
3. Ordenes de compra sugeridas.
4. Registro historico de snapshots.
5. Alertas de reposicion por categoria o sucursal.
6. Resumen semanal consolidado.

## 5. Como encajaria Oracle Cloud y AWS en este proyecto

Si el profesor menciono `Oracle Cloud` y `AWS`, lo mas razonable es que espere una solucion `multicloud` o `hybrid/multi-cloud` donde distintas partes del sistema se ejecuten en distintos proveedores.

## 5.1 Forma simple y defendible de explicarlo

Una arquitectura posible seria:

- `Oracle Cloud`: hospedar la maquina virtual principal donde corre el portal web.
- `AWS`: servicios complementarios para automatizacion, almacenamiento o notificaciones.

Eso tiene mucho sentido academico porque demuestra:

- mas de un proveedor cloud
- separacion de responsabilidades
- resiliencia
- escalabilidad futura

## 5.2 Propuesta concreta para este proyecto

### Opcion A. Oracle Cloud como servidor principal y AWS como automatizacion

#### Oracle Cloud

En `Oracle Cloud` podria ir:

- una `VM` Linux
- servidor web simple con `Apache` o `Nginx`
- despliegue del frontend del proyecto
- archivos locales de respaldo
- opcionalmente un pequeño backend futuro

Rol de Oracle en esta propuesta:

- servir la pagina principal
- alojar el proyecto disponible en internet
- actuar como entorno central de presentacion

#### AWS

En `AWS` podrian ir:

- `SES` para envio de correos
- `S3` para almacenar reportes PDF
- `Lambda` para generar tareas programadas
- `CloudWatch Events / EventBridge` para ejecuciones diarias

Rol de AWS en esta propuesta:

- generar reportes automaticos
- enviar correos
- almacenar evidencia y reportes
- ejecutar automatizaciones sin mantener otro servidor completo

## 5.3 Flujo empresarial propuesto

El flujo podria verse asi:

1. El usuario entra al dashboard alojado en `Oracle Cloud`.
2. El dashboard consulta APIs de proveedores, ventas y stock.
3. Una tarea programada en `AWS` genera un reporte diario.
4. Ese reporte se guarda en `S3`.
5. `AWS SES` envia el resumen por correo a gerencia.
6. Si hay riesgo de quiebre, se envia una alerta y eventualmente una orden sugerida.

## 5.4 Opcion B. Oracle Cloud para frontend y AWS para backend liviano

Otra opcion muy defendible:

- `Oracle Cloud VM`: frontend y sitio principal
- `AWS Lambda + API Gateway`: backend pequeño para:
  - generar PDF
  - enviar correos
  - registrar ordenes sugeridas
  - guardar historial

Ventaja:

- no necesitas mantener otro servidor backend completo
- pagas solo cuando corre la automatizacion
- queda muy alineado con arquitectura moderna por servicios

## 5.5 Opcion C. Oracle Cloud para app y AWS para respaldo

Mas simple aun:

- Oracle aloja la app
- AWS guarda respaldos, PDFs y snapshots

Esto seria util para defender:

- alta disponibilidad
- separacion entre operacion y respaldo
- estrategia multicloud real

## 6. Como se veria la maquina virtual en Oracle Cloud

Una VM simple en `Oracle Cloud` podria tener:

- Ubuntu Server
- Nginx o Apache
- el proyecto HTML/CSS/JS
- acceso HTTPS
- usuario administrador
- firewall con puertos web habilitados

### Funcion de la VM

- servir el dashboard al navegador
- almacenar archivos locales de respaldo
- eventualmente ejecutar un backend liviano en el futuro

## 7. Que parte podria ir en AWS exactamente

### Correo

- `Amazon SES` para enviar notificaciones y reportes

### PDF

- `Lambda` para generar PDF
- `S3` para almacenarlos

### Ordenes de compra

- una `Lambda` podria recibir datos del dashboard o de un proceso diario
- generar una orden sugerida en `JSON`, `PDF` o `CSV`
- guardarla en `S3`
- enviarla por correo al responsable

### Programacion diaria

- `EventBridge` podria ejecutar una tarea todos los dias a cierta hora

## 8. Como defender esto frente al profesor

Una forma clara de explicarlo seria:

> El proyecto actual ya funciona como cliente de servicios desacoplados. Para una siguiente etapa, podemos desplegar el portal en una maquina virtual de Oracle Cloud para asegurar disponibilidad externa y usar AWS para automatizaciones como envio de correos, almacenamiento de reportes PDF y generacion de ordenes de compra sugeridas. Eso transforma la solucion en una arquitectura multicloud, donde Oracle cumple el rol de hosting principal y AWS el rol de automatizacion y respaldo operativo.

## 9. Que sentido empresarial tiene esta evolucion

Esta evolucion aporta valor real porque permite:

- alojar el sistema en internet
- entregar reportes automáticos a gerencia
- disminuir reaccion tardia ante quiebres de stock
- dejar evidencia documental
- separar hosting, automatizacion y respaldo entre nubes distintas

## 10. Propuesta de roadmap por fases

## Fase 1. Estado actual

- portal documental
- integracion con 3 APIs
- analitica simple
- ejercicios resueltos

## Fase 2. Despliegue cloud

- subir el frontend a una VM en Oracle Cloud
- asegurar acceso externo
- configurar HTTPS

## Fase 3. Automatizacion AWS

- generar PDF diario
- almacenar reportes en S3
- enviar resumen por SES

## Fase 4. Abastecimiento asistido

- detectar alertas criticas
- generar ordenes de compra sugeridas
- enviar al area responsable

## Fase 5. Historial y tendencia

- guardar snapshots
- mostrar evolucion historica
- apoyar decisiones semanales y mensuales

## 11. Conclusion

El proyecto actual ya funciona como una buena base academica de transformacion digital para Lidl Chile.

Los proximos pasos mas lógicos son:

- desplegarlo en nube
- automatizar reportes y alertas
- generar ordenes de compra sugeridas
- separar hosting y automatizacion entre `Oracle Cloud` y `AWS`

Eso permitiria convertir una demo funcional en una propuesta empresarial mucho mas cercana a una plataforma real de operaciones y abastecimiento.
