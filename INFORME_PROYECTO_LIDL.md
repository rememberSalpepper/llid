# Informe del Proyecto - Lidl Chile

## 1. Contexto del caso

Lidl Chile solicito inicialmente una solucion urgente para centralizar informacion de las areas de `Ventas`, `Proveedores` y `Marketing` mediante una pagina web HTML con acceso a una `nube hibrida`, usando `OneDrive` y `Google Drive`.

Despues de esa primera entrega, el caso evoluciono hacia un escenario de `Industria 4.0`, donde el gerente solicito un seguimiento del desarrollo para integrar informacion de proveedores y ventas, con el objetivo de proyectar la demanda diaria y apoyar el abastecimiento sostenible.

## 2. Requerimientos detectados

### Primera parte

- Crear una pagina web en HTML.
- Permitir acceso por departamento.
- Integrar OneDrive y Google Drive.
- Dejar respaldo local de archivos.
- Permitir una demostracion inmediata.

### Segunda parte

- Disenar un sistema orientado a microservicios.
- Consumir datos de cuatro proveedores:
  - lacteos
  - aves
  - vacunos
  - vegetales
- Consultar ventas de tres sucursales:
  - Las Condes
  - Santiago Centro
  - Renca
- Validar acceso mediante Bearer Token.
- Cruzar demanda y stock para proyectar reposicion.
- Mantener ejercicios funcionales del caso como documentacion separada.

## 3. Objetivo general

Construir una solucion web simple, funcional y defendible que permita:

- acceder a los archivos del repositorio comun
- conectarse a ambas nubes SaaS
- consumir APIs reales de proveedores y ventas
- analizar la demanda observada
- apoyar decisiones de abastecimiento de forma clara

## 4. Solucion desarrollada

Se construyo un `dashboard web` en:

- `HTML`
- `CSS`
- `JavaScript`

La solucion puede ejecutarse con:

```bash
python3 -m http.server 8000
```

y luego abrir:

```text
http://localhost:8000
```

## 5. Componentes implementados

### 5.1 Portal multicloud

Se creo una pagina principal con acceso a:

- Ventas
- Proveedores
- Marketing

Cada area tiene:

- boton para OneDrive
- boton para Google Drive
- descarga del archivo Excel local

Los enlaces SaaS, endpoints y tokens pueden configurarse desde la misma pagina o mediante `config.json`; no quedan secretos dentro del codigo fuente.

### 5.2 Panel de proveedores

Se agrego un modulo para consumir en tiempo real la API de proveedores:

- URL: `https://lorenzoc.cl/api/api.php`
- Token: `TOKEN_PROVEEDORES`

Se consultan los cuatro proveedores y se muestran sus productos, stock y datos operativos.

### 5.3 Panel de ventas

Se agrego un formulario para consultar la API de ventas:

- URL: `https://lorenzoc.cl/api/ventas.php`
- Token: `TOKEN_VENTAS`

Se pueden revisar:

- ventas de la hora actual
- ventas por hora especifica
- resumen del dia
- comparativo total de sucursales

### 5.4 Panel de stock y logistica

La web incorpora un panel operacional para consultar:

- estado del centro de distribucion
- inventario y alertas
- stock por sucursal y categoria
- despachos del dia con trazabilidad

## 6. Como se hizo

### Paso 1. Revision del material

Se reviso el PPT del caso, los archivos Excel y la documentacion de ambas APIs para identificar requerimientos reales, restricciones y datos necesarios.

### Paso 2. Desarrollo del frontend

Se creo una interfaz clara y responsiva para exponer la solucion de forma profesional, sin depender de un backend local complejo.

### Paso 3. Integracion de servicios

Se validaron los endpoints reales con `curl` y luego se integraron mediante `fetch` en JavaScript, usando el header:

```http
Authorization: Bearer <token>
```

### Paso 4. Analisis de negocio

Se implemento una logica simple de proyeccion:

- observar demanda en hora punta
- agrupar ventas por proveedor
- estimar una proyeccion diaria
- comparar con el stock disponible

Esto permite explicar el abastecimiento sostenible de manera simple y funcional.

## 7. Requerimientos tecnicos cubiertos

- Web HTML operativa
- Acceso a OneDrive y Google Drive
- Respaldo de archivos locales
- Consumo real de API REST
- Autenticacion Bearer Token
- Visualizacion de proveedores
- Visualizacion de ventas por sucursal
- Analisis de demanda y reposicion
- Ejercicios resueltos del caso

## 8. Relacion con microservicios

Aunque la solucion actual corre como frontend estatico, el diseno queda alineado con una arquitectura de microservicios porque:

- los proveedores ya exponen informacion desacoplada por endpoint
- las ventas son otro servicio independiente
- la autenticacion se controla por token
- el modulo de demanda puede evolucionar a un microservicio propio
- el dashboard actua como cliente consumidor de servicios

## 9. Resultado final

El proyecto quedo:

- simple de ejecutar
- funcional para demostracion inmediata
- conectado a servicios reales
- alineado con el caso de negocio
- preparado para futuras ampliaciones

## 10. Conclusion

La solucion desarrollada responde correctamente a las dos etapas del caso Lidl.

Primero, resuelve la necesidad de un repositorio comun con nube hibrida. Luego, amplia el sistema hacia una logica de Industria 4.0 al integrar proveedores, ventas y una proyeccion basica de demanda para apoyar decisiones de abastecimiento.

En terminos academicos y funcionales, el sistema queda listo para ser presentado, explicado y extendido en una siguiente etapa con simuladores o microservicios en tiempo real.
