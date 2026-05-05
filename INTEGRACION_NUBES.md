# Integracion de OneDrive y Google Drive

## Por que se necesitan si ya tenemos las APIs

Las APIs entregan datos operacionales: stock, ventas, despachos, turnos. Son datos transaccionales que cambian cada hora.

Pero un supermercado tambien maneja documentos que no vienen de ninguna API:

| Area | Documentos tipicos | Por que no estan en la API |
|---|---|---|
| Ventas | Contratos con clientes, metas trimestrales, reportes PDF | Son documentos de gestion, no datos transaccionales |
| Proveedores | Ordenes de compra, certificados sanitarios, convenios | Son archivos legales y administrativos |
| Marketing | Disenos de campana, fotos, calendarios, presupuestos | Son archivos creativos y de planificacion |

Las APIs resuelven la operacion. Las nubes resuelven la documentacion. El dashboard conecta ambos mundos.

## Que rol cumple cada nube

### OneDrive (Microsoft 365)

Nube corporativa. Para documentos que necesitan control de acceso, versionado y auditoria.

Ejemplo: Proveedores sube un contrato con Agroindustrial Los Aromos. Solo el jefe de abastecimiento y gerencia pueden verlo. OneDrive controla esos permisos.

### Google Drive

Nube colaborativa. Para documentos de trabajo compartido con edicion en tiempo real.

Ejemplo: Marketing crea una planilla de campanas del mes. Tres personas la editan al mismo tiempo. Google Drive maneja eso.

### Respaldo local (servidor)

Los archivos Excel originales quedan en el servidor. Si ambas nubes fallan o no hay internet, la informacion sigue disponible.

## Guia paso a paso para dejarlo funcionando

### Paso 1: Crear las carpetas en OneDrive

Necesitas una cuenta de Microsoft (puede ser la cuenta INACAP, Outlook o Hotmail).

1. Abrir el navegador e ir a **onedrive.live.com**.
2. Iniciar sesion con tu cuenta Microsoft.
3. Click en **Nuevo** > **Carpeta**.
4. Crear tres carpetas:
   - `Lidl - Ventas`
   - `Lidl - Proveedores`
   - `Lidl - Marketing`
5. Entrar a la carpeta `Lidl - Ventas`.
6. Click en **Cargar** > **Archivos**.
7. Subir el archivo `ventas_clientes_2025.xlsx` (esta en la carpeta del proyecto).
8. Volver atras y repetir:
   - En `Lidl - Proveedores` subir `proveedores_supermercado_2025.xlsx`.
   - En `Lidl - Marketing` subir `marketing_lidl_2025.xlsx`.

Ahora compartir cada carpeta:

9. Click derecho sobre `Lidl - Ventas` > **Compartir**.
10. En la ventana que aparece, click en **Copiar vinculo**.
    - Si pide configurar permisos, elegir **Cualquier persona con el vinculo puede ver**.
11. Pegar ese enlace en un bloc de notas. Se vera algo como:
    ```
    https://1drv.ms/f/s!AjK...
    ```
12. Repetir para `Lidl - Proveedores` y `Lidl - Marketing`.

Al final debes tener 3 enlaces de OneDrive guardados.

### Paso 2: Crear las carpetas en Google Drive

Necesitas una cuenta de Google (Gmail).

1. Abrir el navegador e ir a **drive.google.com**.
2. Iniciar sesion con tu cuenta Google.
3. Click en **Nuevo** > **Carpeta**.
4. Crear tres carpetas:
   - `Lidl - Ventas`
   - `Lidl - Proveedores`
   - `Lidl - Marketing`
5. Entrar a `Lidl - Ventas`.
6. Arrastrar o subir el archivo `ventas_clientes_2025.xlsx`.
7. Repetir con las otras dos carpetas y sus archivos respectivos.

Ahora compartir cada carpeta:

8. Click derecho sobre `Lidl - Ventas` > **Compartir** > **Compartir**.
9. En la parte inferior de la ventana, click en **Copiar enlace**.
   - Si dice "Restringido", cambiarlo a **Cualquier persona con el enlace** > **Lector**.
10. Pegar ese enlace en el bloc de notas. Se vera algo como:
    ```
    https://drive.google.com/drive/folders/1aBcDe...
    ```
11. Repetir para `Lidl - Proveedores` y `Lidl - Marketing`.

Al final debes tener 3 enlaces de Google Drive guardados. En total ya tienes 6 enlaces (3 OneDrive + 3 Google Drive).

### Paso 3: Configurar los enlaces en el proyecto

Opcion recomendada para una demo local:

1. Levantar la web.
2. Abrir la seccion `Configuracion`.
3. Pegar los 6 enlaces en los campos de nube documental.
4. Guardar la configuracion.

Opcion recomendada para despliegue:

1. Copiar `config.example.json` como `config.json`.
2. Completar los enlaces dentro de `cloudLinks`.
3. Guardar `config.json` en el servidor donde se publica la web.

`config.json` esta ignorado por git para que enlaces privados, endpoints y tokens reales no queden versionados.

### Paso 4: Verificar que funciona

1. Abrir la terminal en la carpeta del proyecto.
2. Ejecutar `python3 -m http.server 8000`.
3. Abrir `http://localhost:8000` en el navegador.
4. En la seccion de departamentos, hacer click en el boton **OneDrive** de Ventas.
5. Debe abrir la carpeta compartida de OneDrive en una pestana nueva.
6. Hacer click en **Google Drive** de Ventas.
7. Debe abrir la carpeta compartida de Google Drive en otra pestana.
8. Repetir con Proveedores y Marketing.

Si un boton aparece **opaco y no responde**, el enlace no fue configurado.

Si un boton abre una pagina de **error o acceso denegado**, el enlace esta mal copiado o los permisos de la carpeta no estan configurados como publicos.

### Paso 5: Que subir a cada carpeta (sugerido)

No es obligatorio tener contenido de ejemplo, pero para la demo queda mejor si cada carpeta tiene al menos un archivo. Los mismos Excel del proyecto sirven:

| Carpeta | Archivo a subir | Donde |
|---|---|---|
| Lidl - Ventas | `ventas_clientes_2025.xlsx` | OneDrive y Google Drive |
| Lidl - Proveedores | `proveedores_supermercado_2025.xlsx` | OneDrive y Google Drive |
| Lidl - Marketing | `marketing_lidl_2025.xlsx` | OneDrive y Google Drive |

En total son 6 subidas (3 archivos x 2 nubes). Tarda menos de 5 minutos.

## Resumen rapido

```
1. Crear 3 carpetas en OneDrive, subir un archivo a cada una, compartir y copiar enlaces.
2. Crear 3 carpetas en Google Drive, subir un archivo a cada una, compartir y copiar enlaces.
3. Configurar los 6 enlaces desde la web o desde config.json.
4. Guardar, levantar el servidor y verificar que los botones abren las carpetas.
```

## Por que esto es nube hibrida

| Criterio | Cumplimiento |
|---|---|
| Usa mas de un proveedor cloud | Si: Microsoft (OneDrive) + Google (Drive) |
| Mantiene componente local | Si: archivos Excel en servidor |
| Cada capa tiene un proposito distinto | Si: corporativo, colaborativo, respaldo |
| No depende de un solo proveedor | Si: si uno falla, el otro sigue operando |

Una nube hibrida no es solo "usar dos nubes". Es que cada servicio cumpla un rol distinto y que la caida de uno no detenga la operacion.

- OneDrive se cae: Google Drive y las APIs siguen funcionando, los archivos locales siguen en el servidor.
- Google Drive se cae: OneDrive y las APIs siguen funcionando.
- No hay internet: los archivos Excel locales siguen accesibles desde el servidor.
- El servidor se cae: ambas nubes siguen accesibles desde cualquier navegador.
