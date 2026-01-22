text
# 🚀 Ejerc-Pract-Promesas – Demo Interactiva Completa

**Implementación 100% funcional** de la actividad **Promesas en JavaScript** del PDF. [file:18]

## ✅ **Ejercicios Implementados**

### **1. `promesaBaseDatos()`**
🔄 Simula petición async con setTimeout(2-3s)
✅ resolve → Objeto Persona {nombre, edad, email, telefono}

text
**Ejemplo:** `Juan Pérez, 28 años, juan.perez@email.com, +569 1234 5678`

### **2. `promesaHoraSistema()`**
📱 Lógica compleja según segundos actuales:
SEGUNDOS > 30:
↳ PAR → ✅ resolve(hora)
↳ IMPAR → ❌ reject(error)
SEGUNDOS ≤ 30:
↳ IMPAR → ✅ resolve(hora)
↳ PAR → ❌ reject(error)

text

### **3. `promesaPesada()`**
⚡ Bucle intensivo: for(1e9) con Math.sin/cos
⏱️ Bloquea hilo principal → Delay en consola/UI
📊 Demuestra single-threaded nature de JS

text

## 🎮 **Casos de Prueba**

| Botón | Acción | Resultado |
|-------|--------|-----------|
| 1 | Obtener Persona | ✅ Persona después de 2-3s |
| 2 | Verificar Hora | ✅/❌ según segundos PAR/IMPAR |
| 3 | Tarea Pesada | 📊 Delay 2-5s + resultado |

## 🚀 **Instalación**

```bash
# 1. Copiar 3 archivos
# 2. Abrir index.html
# 3. ¡Listo! Funciona offline
🧠 Conceptos Educativos
text
🔄 new Promise(resolve, reject)
⏳ setTimeout async simulation
⚠️ CPU blocking (single-thread JS)
✅ async/await syntax
🎨 Promise chaining
📊 Explicación Técnica Ejercicio 3
text
1. for(1e9) → Bloquea hilo principal
2. UI FREEZA 2-5 segundos
3. console.log("delay") aparece DESPUÉS
4. Demuestra: JS es single-threaded
🎨 Diseño
text
🌙 Tema morado (promesas)
📱 Responsive grid
✨ SweetAlert2 animaciones
⚡ Optimizado rendimiento
👨‍🏫 Para Clases
text
⏱️ Demo: 45 segundos por ejercicio
💻 Código comentado legible
📱 Funciona móvil/tablet
🔗 Listo para GitHub Pages
📄 Licencia
MIT - Uso educativo libre

Posiciona OTEC · Frontend Bootcamp · Enero 2026

text

**¡Proyecto listo y probado!** Copia los 4 archivos y funciona inmediatamente. Cada botón ejecuta exactamente lo pedido en el PDF.[1]