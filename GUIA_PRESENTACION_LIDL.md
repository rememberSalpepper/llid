# Guía simple del proyecto y guion de presentación

## 1. Idea principal del proyecto

Este proyecto es un portal web académico basado en un caso de Lidl Chile.

La idea central es reunir en una sola página información que normalmente estaría separada en varios lugares:

- Documentos de Ventas, Proveedores y Marketing.
- Enlaces a OneDrive y Google Drive.
- Archivos Excel locales como respaldo.
- Consultas a APIs externas de proveedores, ventas y stock.

En palabras simples:

> El proyecto convierte varias fuentes separadas de información en un portal único para revisar documentos y datos operativos.

---

## 2. Problema que teníamos

Antes del portal, la información estaba dispersa:

- Unos documentos estaban en OneDrive.
- Otros estaban en Google Drive.
- Los respaldos estaban en archivos Excel locales.
- Los datos actualizados venían desde APIs externas.

Eso hacía que fuera más difícil explicar el caso, porque había que revisar varias plataformas distintas.

El problema principal era:

> No existía un lugar único para consultar y demostrar la información operativa del caso.

---

## 3. Solución que hicimos

Creamos una web estática que funciona como centro de control.

La web permite:

- Ver las áreas principales del supermercado.
- Acceder a documentos por área.
- Consultar datos de proveedores.
- Consultar ventas.
- Consultar stock, inventario y despachos.
- Usar archivos Excel como respaldo local.

La página no reemplaza a OneDrive, Google Drive, Excel ni las APIs.

Su función es ordenarlos y mostrarlos desde un solo lugar.

---

## 4. Cómo funciona técnicamente

El proyecto usa archivos simples de una web estática:

### `index.html`

Es la estructura de la página.

Define las secciones visibles:

- Inicio.
- Repositorio multicloud.
- Estado de conexiones.
- Proveedores.
- Ventas.
- Stock.

### `styles.css`

Define el diseño visual.

Controla colores, tarjetas, botones, tablas, formularios y distribución de la página.

### `script.js`

Es la lógica del portal.

Hace cosas como:

- Cargar la configuración.
- Activar botones.
- Abrir enlaces a Drive.
- Consultar APIs.
- Mostrar tablas.
- Crear gráficos.
- Mostrar mensajes de error o carga.

### `config.json`

Es el archivo de configuración real del proyecto.

Ahí están los enlaces, endpoints y tokens necesarios para que la web funcione localmente.

Importante:

> `config.json` no se debe subir a git ni copiar en documentos públicos, porque contiene datos sensibles.

### `config.example.json`

Es una plantilla limpia.

Sirve para mostrar cómo debe ser la configuración, pero sin secretos reales.

### Archivos Excel

Son respaldos locales:

- `ventas_clientes_2025.xlsx`
- `proveedores_supermercado_2025.xlsx`
- `marketing_lidl_2025.xlsx`

Sirven para demostrar que el caso no depende solamente de internet o de las APIs.

---

## 5. Cómo ejecutar el proyecto

Desde la carpeta del proyecto:

```bash
python3 -m http.server 8000
```

Luego abrir en el navegador:

```text
http://127.0.0.1:8000/
```

Si el servidor ya está levantado, solo hay que entrar a esa URL.

---

## 6. Qué hace cada sección de la web

## Inicio

Presenta el portal como un centro de control de operaciones y abastecimiento.

Sirve para explicar la idea general:

> Esta web centraliza documentos, datos y respaldos del caso Lidl.

## Repositorio multicloud por área

Muestra las áreas:

- Ventas.
- Proveedores.
- Marketing.

Cada área tiene acceso a:

- OneDrive.
- Google Drive.
- Archivo Excel local.

Esta sección demuestra el enfoque multicloud.

## Estado de conexiones

Muestra si la configuración y las conexiones están disponibles.

Sirve para confirmar que:

- Se cargó `config.json`.
- Hay APIs configuradas.
- Hay enlaces cloud configurados.

Esta sección es más técnica. Para una presentación escolar se puede explicar rápido o no darle tanto protagonismo.

## Proveedores

Permite cargar información desde la API de proveedores.

Al presionar el botón, la web consulta datos externos y muestra:

- Tarjetas resumen.
- Tabla de información.
- Gráfico.

Esta sección demuestra que la web no solo abre documentos, también consume datos en tiempo real.

## Ventas

Permite consultar ventas por sucursal, modo y hora.

La web envía una consulta a la API de ventas y muestra los resultados de forma ordenada.

Sirve para simular una revisión comercial u operativa.

## Stock

Permite revisar inventario y despachos.

Incluye consultas relacionadas con:

- Centro de distribución.
- Sucursales.
- Categorías.
- Despachos.

Esta sección representa la parte logística del proyecto.

---

## 7. Para qué sirven OneDrive, Google Drive y Excel

## OneDrive

Representa un repositorio formal de documentos.

Se puede usar para guardar documentos institucionales o compartidos por área.

Ejemplo:

> Documentos oficiales de Ventas, Proveedores o Marketing.

## Google Drive

Representa una segunda nube.

Sirve para demostrar colaboración y disponibilidad en otra plataforma.

Ejemplo:

> Archivos compartidos por equipos o respaldos colaborativos.

## Excel local

Representa el respaldo offline.

Sirve para que el proyecto siga teniendo evidencia aunque falle internet, Drive o una API.

Ejemplo:

> Si una API no responde, todavía existe un archivo Excel con datos de respaldo.

---

## 8. Por qué usamos `config.json`

Antes, el código podía tener datos reales escritos directamente.

Eso no es recomendable porque:

- Expone tokens.
- Expone enlaces privados.
- Hace difícil cambiar endpoints.
- Mezcla la lógica de la web con datos sensibles.

Ahora la web carga `config.json` automáticamente.

Eso permite que:

- El código quede más limpio.
- Los secretos queden fuera del código público.
- La configuración se pueda cambiar sin modificar `script.js`.

Frase simple para explicar:

> La configuración está separada del código para proteger datos sensibles y hacer el proyecto más ordenado.

---

## 9. Estado actual del proyecto

El proyecto está completo para una presentación académica.

Ya permite demostrar:

- Portal web local.
- Organización por áreas.
- Enlaces multicloud.
- Archivos Excel de respaldo.
- Consultas a APIs.
- Tablas y gráficos.
- Configuración externa.

Pendientes menores que se pueden mencionar si preguntan:

- Actualizar documentación antigua.
- Escapar datos externos antes de insertarlos como HTML.
- Dejar Chart.js local para no depender del CDN.

Estos puntos no impiden la demo principal.

---

# Guion para presentar

## Diapositiva 1: Presentación del proyecto

> Buenos días. Mi proyecto es un portal multicloud académico basado en Lidl Chile.
> La idea es centralizar documentos, respaldos y datos operativos en una sola web.
> El objetivo no es crear una tienda online, sino un centro de control para revisar información de operaciones y abastecimiento.

## Diapositiva 2: Problema

> El problema inicial era que la información estaba separada.
> Algunos documentos estaban en OneDrive, otros en Google Drive, algunos datos estaban en Excel y otra información venía desde APIs.
> Eso hacía más difícil revisar o explicar el caso, porque había que moverse entre varias fuentes.

## Diapositiva 3: Solución

> La solución fue crear una web estática que reúna esas fuentes.
> Desde una sola página se puede acceder a documentos, consultar datos externos y revisar respaldos locales.
> La web no reemplaza las herramientas originales, sino que las organiza.

## Diapositiva 4: Cómo funciona

> Técnicamente, el proyecto usa HTML, CSS y JavaScript.
> `index.html` contiene la estructura, `styles.css` el diseño y `script.js` la lógica.
> Además, la configuración real se carga desde `config.json`, que queda fuera de git para proteger datos sensibles.

## Diapositiva 5: Rol de OneDrive, Google Drive y Excel

> OneDrive representa el repositorio formal de documentos.
> Google Drive representa una segunda nube para colaboración.
> Excel funciona como respaldo local.
> Esto muestra una solución multicloud con respaldo offline.

## Diapositiva 6: Cierre

> En conclusión, el proyecto funciona como un portal centralizado.
> Permite revisar documentos por área, consultar proveedores, ventas y stock, y mantener respaldos locales.
> Para la demo académica, el proyecto está completo porque demuestra integración, organización y consulta de datos reales desde una web local.

---

# Guion para demostrar la web en vivo

## 1. Abrir la página

Abrir:

```text
http://127.0.0.1:8000/
```

Decir:

> Esta es la página principal del portal. Desde aquí se accede a las áreas y módulos operativos.

## 2. Mostrar el inicio

Decir:

> El inicio presenta el centro de control. Resume la idea del proyecto: operaciones, abastecimiento, proveedores, ventas y stock en un solo lugar.

## 3. Ir a Multicloud

Decir:

> Aquí están las áreas principales: Ventas, Proveedores y Marketing.
> Cada una tiene enlaces a OneDrive, Google Drive y un Excel local.
> Esto demuestra que el proyecto trabaja con más de una nube y además mantiene respaldo local.

## 4. Mostrar Proveedores

Acción:

- Presionar el botón para cargar proveedores.

Decir:

> En esta sección la web consulta una API externa.
> Luego transforma la respuesta en tarjetas, tabla y gráfico para que sea más fácil de leer.

## 5. Mostrar Ventas

Acción:

- Elegir sucursal o modo.
- Consultar ventas.

Decir:

> Esta parte permite revisar información comercial.
> La consulta se hace a una API de ventas y la respuesta se muestra de forma resumida.

## 6. Mostrar Stock

Acción:

- Cambiar vista o detalle.
- Consultar stock.

Decir:

> Esta sección corresponde a logística.
> Permite consultar inventario, centros de distribución, sucursales y despachos.

## 7. Cierre de la demo

Decir:

> Con esto se demuestra que el portal centraliza documentos, nubes, respaldos y datos operativos.
> El valor del proyecto está en ordenar distintas fuentes de información en una sola interfaz simple.

---

# Respuestas rápidas si el profesor pregunta

## ¿El proyecto es una página web o un sistema completo?

Es una web estática con integración a fuentes externas.

No tiene backend propio, pero sí consume APIs y carga configuración externa.

## ¿Por qué se usa `config.json`?

Para separar la configuración sensible del código.

Así los tokens y enlaces reales no quedan escritos en `script.js`.

## ¿Qué significa multicloud?

Significa que el proyecto usa más de una nube.

En este caso se muestran OneDrive y Google Drive como repositorios documentales.

## ¿Para qué están los Excel?

Son respaldos locales.

Sirven para mantener una copia de datos aunque una nube o API no esté disponible.

## ¿El proyecto está completo?

Sí, está completo para la demo académica.

Tiene portal, documentos por área, integración cloud, respaldo Excel y consultas a APIs.

## ¿Qué se podría mejorar después?

Se podrían mejorar detalles como:

- Documentación antigua.
- Seguridad al mostrar datos externos.
- Dependencia de Chart.js desde CDN.
- Mensajes de error más amigables.

Pero esas mejoras no bloquean la presentación.

