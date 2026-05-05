# Ejercicios 2 y 3 - Continuidad del Caso Lidl Chile

## 1. Que ejercicios nuevos quedaron cubiertos

Si. Los ejercicios nuevos quedaron cubiertos como documentacion de apoyo y se pueden demostrar usando los paneles operacionales del proyecto.

El archivo anterior `EJERCICIOS_RESUELTOS.md` ya cubria:

- proveedores
- ventas
- errores de autenticacion
- comparaciones horarias y por sucursal
- cruce simple entre ventas y stock de proveedores

Ahora, con la continuidad del caso, tambien se cubre:

- consulta del `Centro de Distribucion Lidl Pudahuel`
- comparacion de stock actual de sucursales
- trazabilidad de despachos del CD
- cruce entre `proveedores + ventas + stock local`

## 2. APIs involucradas en esta etapa

### Proveedores

- URL: `https://lorenzoc.cl/api/api.php`
- Token: `TOKEN_PROVEEDORES`

### Ventas

- URL: `https://lorenzoc.cl/api/ventas.php`
- Token: `TOKEN_VENTAS`

### Stock CD y sucursales

- URL: `https://www.lorenzoc.cl/api/stock.php`
- Token: `TOKEN_STOCK`

## 3. Ejercicios nuevos resueltos

## 3.1 Consultar el estado del CD Pudahuel

Consulta aplicada:

```bash
curl -H "Authorization: Bearer TOKEN_STOCK" "https://www.lorenzoc.cl/api/stock.php?vista=cd"
```

Que se observa:

- turno activo
- encargado del turno
- foco operacional del turno
- estructura de turnos del dia

Interpretacion:

- el CD opera como nodo logístico central
- la API demuestra continuidad operacional 24/7
- esto refuerza la idea de una arquitectura orientada a abastecimiento en tiempo real

## 3.2 Consultar el inventario del CD del dia

Consulta aplicada:

```bash
curl -H "Authorization: Bearer TOKEN_STOCK" "https://www.lorenzoc.cl/api/stock.php?vista=cd&resumen=dia"
```

Que se analiza:

- inventario total del CD
- productos en alerta
- porcentaje de capacidad
- estado del stock por producto
- valor del inventario

Interpretacion:

- permite identificar si el CD mantiene stock suficiente para soportar despachos
- deja evidencia de que el sistema ya no solo ve ventas, sino tambien capacidad logística

## 3.3 Revisar operaciones del turno actual del CD

Consulta aplicada:

```bash
curl -H "Authorization: Bearer TOKEN_STOCK" "https://www.lorenzoc.cl/api/stock.php?vista=cd&operaciones=1"
```

Que se observa:

- recepcion desde proveedor
- despacho hacia sucursales
- transferencias internas
- hora y trazabilidad de cada operacion

Interpretacion:

- esto ayuda a defender la capa operativa del sistema
- demuestra que la arquitectura puede mostrar movimientos reales del flujo logístico

## 3.4 Comparar el stock actual de las tres sucursales

Consulta aplicada:

```bash
curl -H "Authorization: Bearer TOKEN_STOCK" "https://www.lorenzoc.cl/api/stock.php?vista=local&sucursal=todas"
```

Que se compara:

- valor total del inventario por sucursal
- total de items distintos
- alertas de reposicion

Interpretacion:

- permite ordenar sucursales por capital inmovilizado
- permite explicar qué local tiene mayor presión de reposición

## 3.5 Filtrar una sucursal por categoria

Consulta aplicada:

```bash
curl -H "Authorization: Bearer TOKEN_STOCK" "https://www.lorenzoc.cl/api/stock.php?vista=local&sucursal=las_condes&categoria=Lácteos"
```

Que se observa:

- stock actual por producto de la categoria
- unidades vendidas hoy
- reabastecimiento del dia
- porcentaje de capacidad y estado

Interpretacion:

- esto permite revisar una familia de productos especifica
- sirve como base para ejercicios de reposicion por categoria

## 3.6 Consultar despachos del CD hacia todas las sucursales

Consulta aplicada:

```bash
curl -H "Authorization: Bearer TOKEN_STOCK" "https://www.lorenzoc.cl/api/stock.php?vista=despachos&sucursal=todas"
```

Que se analiza:

- cantidad de productos enviados por sucursal
- valor total del despacho
- guias de despacho
- hora de salida y trazabilidad

Interpretacion:

- esto completa el flujo entre CD y local
- permite demostrar cadena de abastecimiento, no solo demanda comercial

## 3.7 Ejercicio integrador: proveedor de lacteos vs ventas de Las Condes

Consultas base:

```bash
curl -H "Authorization: Bearer TOKEN_PROVEEDORES" "https://lorenzoc.cl/api/api.php?proveedor=lacteos"
curl -H "Authorization: Bearer TOKEN_VENTAS" "https://lorenzoc.cl/api/ventas.php?sucursal=las_condes&resumen=1"
curl -H "Authorization: Bearer TOKEN_STOCK" "https://www.lorenzoc.cl/api/stock.php?vista=local&sucursal=las_condes&categoria=Lácteos"
```

Cruce realizado en la solucion:

- se toma el stock total del proveedor `lacteos`
- se revisa el stock local de lacteos en `Las Condes`
- se suman las unidades `vendidas_hoy` de la categoria en ese local
- se compara si el proveedor podria cubrir la operacion observada

Interpretacion:

- si el stock del proveedor supera la venta acumulada observada, hay cobertura simple
- si no la supera, se recomienda reforzar pedido o plan de reposicion

## 4. Como demostrar estas consultas con la web

Dentro del sitio:

1. Usa `Cargar 4 proveedores` para probar la API de proveedores.
2. Usa `Consulta por sucursal` para revisar ventas.
3. Usa el panel `Stock y logistica` para probar:
   - `Centro de distribucion`
   - `Stock sucursales`
   - `Despachos del dia`
4. Usa este documento como pauta externa para explicar los cruces y conclusiones.

## 5. Que demuestra esta etapa

Esta continuidad demuestra que el proyecto ahora puede explicar todo el flujo:

- el proveedor informa stock y produccion
- el CD administra inventario y movimientos
- la sucursal vende segun su demanda
- el dashboard cruza la informacion para apoyar abastecimiento

En otras palabras, el proyecto paso de ser una web documental a una plataforma academica de analisis operacional con enfoque de microservicios.
