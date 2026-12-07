# Merah-Hesed

Demo de la tienda web de **Mera Hesed** («Viste con propósito»): catálogo de polos, poleras y oversize con pedidos por WhatsApp.

Es un sitio estático (HTML, CSS y JavaScript), sin dependencias ni paso de compilación.

## Páginas

| Archivo | Qué hace |
|---|---|
| `index.html` | Inicio: portada, categorías, destacados, Amor & Amistad, cómo comprar y medios de pago. |
| `catalogo.html` | Catálogo con filtros por categoría (`?cat=polos`), buscador y «ver más». |
| `producto.html` | Ficha de producto (`?id=el-vive`): color, talla, cantidad, vista previa del mensaje, «Pedir por WhatsApp» y «Agregar a mi pedido». |
| `pedido.html` | Mi pedido: cantidades, datos del cliente y envío de todo el pedido en un solo mensaje de WhatsApp. |

El pedido se guarda en el navegador del cliente (`localStorage`). No hay servidor ni pagos en línea: todo termina en un enlace `https://wa.me/51916474552?text=…` con el mensaje armado.

## Ver la demo en tu computadora

```bash
python3 -m http.server 8000
```

Luego abre <http://localhost:8000>. También funciona abriendo `index.html` directamente.

## Editar contenido

Todo se cambia en `js/data.js`:

- **Número de WhatsApp:** `TIENDA.whatsapp` (con código de país, sin `+` ni espacios) y `TIENDA.whatsappVisible`.
- **Precios:** el campo `precio` de cada producto (por ejemplo `precio: 45`). Con `null` se muestra «Consultar precio».
- **Productos:** agrega o quita objetos de `PRODUCTOS`. Las fotos van en `assets/img/`.
- **Tallas:** la lista `TALLAS`.

Los datos de pago (Yape, Plin, BCP, BBVA) están en `index.html`, sección «Medios de pago».

## Pendiente antes de publicar

- Precios reales y tabla de medidas.
- Fotos originales en buena resolución: las actuales salen de las miniaturas del catálogo.
- Confirmar los números de cuenta y los enlaces a redes sociales.
