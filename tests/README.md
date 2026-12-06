# Pruebas de la tienda: estado de T15

Las pruebas actuales cubren únicamente el prototipo local: recogida, envío, producto de solo recogida y recuperación de un pago simulado fallido. Usan datos de prueba y un navegador aislado. No crean pedidos ni prueban pagos reales.

## Ejecutar

1. Instala las dependencias con `pnpm install --frozen-lockfile` y el navegador con `pnpm exec playwright install chromium`.
2. Inicia el proyecto en modo mock con `pnpm dev` y comprueba que la tienda está disponible en `http://localhost:3000`.
3. En otra terminal ejecuta `pnpm test:e2e:prototipo` (en PowerShell, usa `pnpm.cmd` si la política de scripts bloquea `pnpm`).

Las pruebas solo apuntan a localhost para evitar operaciones en una tienda real.

## Pendiente para completar T15

Tras integrar T1/T2, T7, T10, T11 y T12, adaptar estas pruebas al contrato definitivo y crear pruebas de recogida y envío con pago de prueba que comprueben que cada pedido aparece en el panel. Ejecutarlas contra un entorno desplegado de pruebas, con datos y credenciales de prueba. La URL, la preparación de datos y la limpieza de pedidos deben acordarse con el equipo; no ejecutar compras contra producción. T15 no está terminado hasta que estos flujos pasen en el entorno desplegado.
