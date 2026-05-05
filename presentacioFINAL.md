Verifiqué que el archivo sea válido, tenga 6 slides y no tenga errores de layout.

Script Para Presentar

Slide 1: Problema Inicial

“El problema del caso era que la información estaba dispersa. Por un lado, cada área tenía sus propios documentos: Ventas, Proveedores y Marketing. Por otro lado, los datos operativos estaban separados en distintos servicios, como proveedores, ventas y stock. Esto hacía difícil tener una visión central de la operación. Además, si fallaba una nube o internet, era necesario contar con respaldo local.”

Slide 2: Solución Propuesta

“Para resolver eso construimos un portal operacional centralizado. La idea fue tener una sola web donde el usuario pueda abrir documentos por área, consultar datos operativos reales y acceder a respaldos locales. El usuario no necesita escribir tokens ni URLs: entra al dashboard y desde ahí puede navegar por los módulos.”

Slide 3: Arquitectura

“La arquitectura separa tres cosas importantes. Primero, el frontend, que es la página hecha con HTML, CSS y JavaScript. Segundo, la configuración sensible, que está en config.json, donde van los enlaces, endpoints y tokens. Y tercero, los servicios externos: APIs, OneDrive, Google Drive y archivos Excel. Esto permite que el código fuente quede limpio y que los secretos no estén escritos directamente en script.js.”

Slide 4: Función De Los Drive

“Esta parte es clave. OneDrive y Google Drive no hacen lo mismo que las APIs. Los Drive guardan documentos. OneDrive se usa como nube corporativa para archivos formales como contratos, reportes o certificados. Google Drive se usa como nube colaborativa para archivos de trabajo compartido. Los Excel locales quedan como respaldo. En cambio, las APIs entregan datos operativos vivos, como ventas, stock, proveedores y despachos.”

Frase importante:

“Las nubes resuelven la documentación; las APIs resuelven la operación; los Excel locales resuelven la continuidad.”

Slide 5: Demo Funcional

“En la demo se prueban tres módulos principales. El módulo de proveedores consulta cuatro proveedores y compara stock disponible. El módulo de ventas resume ventas, transacciones y ticket promedio por sucursal. Y el módulo de stock/logística muestra inventario, despachos y trazabilidad. Esto demuestra que la página no es solo una maqueta, sino que consume datos reales.”

Slide 6: Cierre

“En conclusión, el proyecto queda completo para una presentación académica funcional. Se puede ejecutar localmente, carga configuración externa, abre nubes reales, consulta tres APIs y mantiene respaldo en Excel. Como mejoras futuras se podrían agregar login, roles de usuario, alertas automáticas, histórico de datos y despliegue en la nube.”

Cierre Final

“El dashboard conecta documentación multicloud con operación en tiempo real, mejorando la visibilidad y la continuidad operacional para el caso de Lidl Chile.”