# Ejercicios Resueltos - Lidl Chile

## APIs utilizadas

- Proveedores: `https://lorenzoc.cl/api/api.php`
- Token proveedores: `TOKEN_PROVEEDORES`
- Ventas: `https://lorenzoc.cl/api/ventas.php`
- Token ventas: `TOKEN_VENTAS`

## Consultas realizadas

### Consultas de proveedores

```bash
curl -H "Authorization: Bearer TOKEN_PROVEEDORES" "https://lorenzoc.cl/api/api.php?proveedor=lacteos"
curl -H "Authorization: Bearer TOKEN_PROVEEDORES" "https://lorenzoc.cl/api/api.php?proveedor=aves"
curl -H "Authorization: Bearer TOKEN_PROVEEDORES" "https://lorenzoc.cl/api/api.php?proveedor=vacunos"
curl -H "Authorization: Bearer TOKEN_PROVEEDORES" "https://lorenzoc.cl/api/api.php?proveedor=vegetales"
```

### Consultas de ventas

```bash
curl -H "Authorization: Bearer TOKEN_VENTAS" "https://lorenzoc.cl/api/ventas.php?sucursal=todas&resumen=1"
curl -H "Authorization: Bearer TOKEN_VENTAS" "https://lorenzoc.cl/api/ventas.php?sucursal=las_condes&hora=8"
curl -H "Authorization: Bearer TOKEN_VENTAS" "https://lorenzoc.cl/api/ventas.php?sucursal=las_condes&hora=13"
curl -H "Authorization: Bearer TOKEN_VENTAS" "https://lorenzoc.cl/api/ventas.php?sucursal=las_condes&hora=19"
curl -H "Authorization: Bearer TOKEN_VENTAS" "https://lorenzoc.cl/api/ventas.php?sucursal=las_condes&hora=14"
curl -H "Authorization: Bearer TOKEN_VENTAS" "https://lorenzoc.cl/api/ventas.php?sucursal=santiago_centro&hora=14"
curl -H "Authorization: Bearer TOKEN_VENTAS" "https://lorenzoc.cl/api/ventas.php?sucursal=renca&hora=14"
```

### Consultas para validar errores esperados

Sin token:

```bash
curl "https://lorenzoc.cl/api/api.php?proveedor=lacteos"
```

Token incorrecto:

```bash
curl -H "Authorization: Bearer token-invalido" "https://lorenzoc.cl/api/api.php?proveedor=lacteos"
```

Proveedor invalido:

```bash
curl -H "Authorization: Bearer TOKEN_PROVEEDORES" "https://lorenzoc.cl/api/api.php?proveedor=carnes"
```

## 1. Consultar los cuatro proveedores y comparar los stocks disponibles

Se consumieron los cuatro endpoints de proveedores:

- `?proveedor=lacteos`
- `?proveedor=aves`
- `?proveedor=vacunos`
- `?proveedor=vegetales`

Consulta aplicada:

```bash
curl -H "Authorization: Bearer TOKEN_PROVEEDORES" "https://lorenzoc.cl/api/api.php?proveedor=lacteos"
curl -H "Authorization: Bearer TOKEN_PROVEEDORES" "https://lorenzoc.cl/api/api.php?proveedor=aves"
curl -H "Authorization: Bearer TOKEN_PROVEEDORES" "https://lorenzoc.cl/api/api.php?proveedor=vacunos"
curl -H "Authorization: Bearer TOKEN_PROVEEDORES" "https://lorenzoc.cl/api/api.php?proveedor=vegetales"
```

Resultado observado en la fecha consultada:

| Proveedor | Stock total aproximado | Observacion |
|---|---:|---|
| Lacteos | 18.171 | Alto volumen en leche entera |
| Aves | 28.253 | Mayor stock total del conjunto |
| Vacunos | 6.699 | Stock menor y mas sensible a quiebres |
| Vegetales | 12.174 | Mayor disponibilidad por cosecha fresca del martes |

Conclusiones:

- El proveedor con mayor stock es `Aves`.
- `Vacunos` es el proveedor mas sensible frente a una alta demanda.
- `Vegetales` aumenta su disponibilidad los dias de cosecha fresca.

## 2. Ejecutar la misma consulta en dos dias distintos y anotar que campos cambiaron

Consulta de referencia:

```bash
curl -H "Authorization: Bearer TOKEN_PROVEEDORES" "https://lorenzoc.cl/api/api.php?proveedor=vegetales"
```

Segun la guia y la estructura observada, los datos cambian diariamente. Los campos que pueden variar son:

- `fecha_consulta`
- `semana`
- `dia_semana`
- `stock_disponible`
- `produccion_hoy`
- `cosecha_hoy` en vegetales
- `lote`
- datos asociados a calidad o medicion diaria

Interpretacion:

- La API simula condiciones operativas reales.
- Esto permite proyectar demanda segun dia de la semana y variacion de stock.

## 3. Intentar acceder sin el header Authorization y observar el error

Consulta aplicada:

```bash
curl "https://lorenzoc.cl/api/api.php?proveedor=lacteos"
```

Respuesta esperada:

```json
{ "error": true, "codigo": 401, "mensaje": "Token requerido..." }
```

Conclusion:

- El servicio protege el acceso y exige autenticacion obligatoria.
- Esto se alinea con el requerimiento del sistema de usar usuario validado o token bearer.

## 4. Enviar un token incorrecto y observar la diferencia con el error 401

Consulta aplicada:

```bash
curl -H "Authorization: Bearer token-invalido" "https://lorenzoc.cl/api/api.php?proveedor=lacteos"
```

Respuesta esperada:

```json
{ "error": true, "codigo": 403, "mensaje": "Token invalido o no autorizado." }
```

Diferencia:

- `401`: no se envio token o el formato del header es incorrecto.
- `403`: el token existe pero no tiene autorizacion valida.

## 5. Consultar `?proveedor=carnes` y analizar el mensaje de error 404

Consulta aplicada:

```bash
curl -H "Authorization: Bearer TOKEN_PROVEEDORES" "https://lorenzoc.cl/api/api.php?proveedor=carnes"
```

Respuesta esperada:

```json
{
  "error": true,
  "codigo": 404,
  "mensaje": "Proveedor 'carnes' no encontrado. Opciones: lacteos, aves, vacunos, vegetales."
}
```

Conclusion:

- La API valida los parametros de entrada.
- El sistema informa claramente las opciones validas.

## 6. Consultar las 3 sucursales a la misma hora y comparar ticket promedio y transacciones

Consulta sugerida:

```bash
curl -H "Authorization: Bearer TOKEN_VENTAS" "https://lorenzoc.cl/api/ventas.php?sucursal=todas&hora=14"
```

Consulta utilizada en la solucion para comparativo general:

```bash
curl -H "Authorization: Bearer TOKEN_VENTAS" "https://lorenzoc.cl/api/ventas.php?sucursal=todas&resumen=1"
```

Se recomienda usar la misma hora para las tres sucursales. En la web se resuelve automaticamente con comparativo y resumen.

Observaciones del caso:

- `Las Condes`: menos transacciones, ticket mas alto.
- `Santiago Centro`: pico fuerte al mediodia.
- `Renca`: mas transacciones, ticket mas bajo o medio.

Interpretacion:

- Cada sucursal tiene un perfil comercial distinto.
- Esto afecta la demanda por categoria y proveedor.

## 7. Consultar la misma sucursal a las 8h, 13h y 19h

Consultas aplicadas:

```bash
curl -H "Authorization: Bearer TOKEN_VENTAS" "https://lorenzoc.cl/api/ventas.php?sucursal=las_condes&hora=8"
curl -H "Authorization: Bearer TOKEN_VENTAS" "https://lorenzoc.cl/api/ventas.php?sucursal=las_condes&hora=13"
curl -H "Authorization: Bearer TOKEN_VENTAS" "https://lorenzoc.cl/api/ventas.php?sucursal=las_condes&hora=19"
```

Analisis esperado:

- `08:00`: baja actividad
- `13:00`: peak de almuerzo
- `19:00`: peak de salida laboral

Conclusion:

- La curva horaria de la API coincide con el comportamiento esperado del negocio.
- Esto permite usar la hora punta como base para proyeccion de abastecimiento.

## 8. Comparar el resumen del dia entre Renca y Las Condes

Consultas aplicadas:

```bash
curl -H "Authorization: Bearer TOKEN_VENTAS" "https://lorenzoc.cl/api/ventas.php?sucursal=renca&resumen=1"
curl -H "Authorization: Bearer TOKEN_VENTAS" "https://lorenzoc.cl/api/ventas.php?sucursal=las_condes&resumen=1"
```

Resultado observado en la fecha consultada:

| Sucursal | Transacciones | Venta total CLP | Ticket promedio |
|---|---:|---:|---:|
| Las Condes | 73 | 2.256.060 | 30.905 |
| Renca | 172 | 2.969.120 | 17.262 |

Conclusion:

- `Renca` factura mas en total por mayor volumen de transacciones.
- `Las Condes` tiene ticket promedio mas alto.

## 9. Cruzar datos con la API de proveedores: el stock disponible alcanza para la demanda del dia

Consultas aplicadas para el cruce:

```bash
curl -H "Authorization: Bearer TOKEN_PROVEEDORES" "https://lorenzoc.cl/api/api.php?proveedor=lacteos"
curl -H "Authorization: Bearer TOKEN_PROVEEDORES" "https://lorenzoc.cl/api/api.php?proveedor=aves"
curl -H "Authorization: Bearer TOKEN_PROVEEDORES" "https://lorenzoc.cl/api/api.php?proveedor=vacunos"
curl -H "Authorization: Bearer TOKEN_PROVEEDORES" "https://lorenzoc.cl/api/api.php?proveedor=vegetales"
curl -H "Authorization: Bearer TOKEN_VENTAS" "https://lorenzoc.cl/api/ventas.php?sucursal=las_condes&hora=14"
curl -H "Authorization: Bearer TOKEN_VENTAS" "https://lorenzoc.cl/api/ventas.php?sucursal=santiago_centro&hora=14"
curl -H "Authorization: Bearer TOKEN_VENTAS" "https://lorenzoc.cl/api/ventas.php?sucursal=renca&hora=14"
```

En la solucion implementada se hizo una proyeccion simple:

- Se toma la demanda observada a las `14:00` en las tres sucursales.
- Se agrupa por proveedor.
- Se multiplica por `8` bloques horarios como aproximacion de demanda diaria.
- Se compara con el stock total informado por cada proveedor.

Interpretacion:

- Si `stock >= proyeccion`, el abastecimiento es sostenible.
- Si `stock < proyeccion`, se recomienda reposicion.

## 10. Ejecutar `?sucursal=todas&resumen=1` y construir tabla comparativa

Consulta aplicada:

```bash
curl -H "Authorization: Bearer TOKEN_VENTAS" "https://lorenzoc.cl/api/ventas.php?sucursal=todas&resumen=1"
```

Resultado observado:

| Sucursal | Comuna | Transacciones | Venta total CLP | Ticket promedio |
|---|---|---:|---:|---:|
| Lidl Las Condes | Las Condes | 73 | 2.256.060 | 30.905 |
| Lidl Santiago Centro | Santiago | 131 | 2.176.420 | 16.614 |
| Lidl Renca | Renca | 172 | 2.969.120 | 17.262 |

Conclusiones generales:

- `Renca` lidera en volumen.
- `Las Condes` lidera en ticket promedio.
- `Santiago Centro` mantiene un comportamiento intermedio con alta sensibilidad al horario de almuerzo.

## Conclusion final de los ejercicios

Los ejercicios demuestran que:

- las APIs funcionan correctamente con autenticacion bearer token
- los datos tienen logica de negocio y variacion temporal
- es posible cruzar ventas y stock para apoyar decisiones de abastecimiento
- la solucion implementada deja una base clara para evolucionar a microservicios en tiempo real
