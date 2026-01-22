// =========================
// CLASE PERSONA
// =========================
class Persona {
  constructor(nombre, edad, email, telefono) {
    this.nombre = nombre;
    this.edad = edad;
    this.email = email;
    this.telefono = telefono;
  }
  toString() {
    return `👤 ${this.nombre}, ${this.edad} años<br>📧 ${this.email}<br>📱 ${this.telefono}`;
  }
}

// =========================
// 1. ✅ PROMESA BASE DATOS - FUNCIONA
// =========================
function promesaBaseDatos() {
  return new Promise((resolve) => {
    console.log("🔄 Simulando BD...");
    setTimeout(() => {
      resolve(new Persona("Juan Pérez", 28, "juan@email.com", "+56912345678"));
    }, 2000);
  });
}

// =========================
// 2. ✅ PROMESA HORA - FUNCIONA
// =========================
function promesaHoraSistema() {
  return new Promise((resolve, reject) => {
    const ahora = new Date();
    const segundos = ahora.getSeconds();
    const esPar = segundos % 2 === 0;
    
    console.log(`Segundos: ${segundos} (${esPar ? 'PAR' : 'IMPAR'})`);
    
    const resolver = (segundos > 30) ? esPar : !esPar;
    
    setTimeout(() => {
      if (resolver) {
        resolve(ahora.toLocaleTimeString('es-CL'));
      } else {
        reject(`Segundos ${segundos} ${esPar ? 'PAR' : 'IMPAR'} → RECHAZADO`);
      }
    }, 500);
  });
}

// =========================
// 3. ✅ PROMESA PESADA - CORREGIDA (5e8 iteraciones)
// =========================
function promesaPesada() {
  return new Promise((resolve) => {
    console.log("🚀 Tarea pesada iniciada...");
    
    let contador = 0;
    const inicio = Date.now();
    
    // 500 millones - pesado pero NO bloquea completamente
    for (let i = 0; i < 5e8; i++) {
      contador += Math.sin(i * 0.01) * 0.001;
    }
    
    const fin = Date.now();
    const tiempo = (fin - inicio) / 1000;
    
    console.log(`⏱️ Completado en ${tiempo.toFixed(2)}s`);
    resolve(`Contador: ${contador.toFixed(2)} | Tiempo: ${tiempo.toFixed(2)}s`);
  });
}

// =========================
// SWEETALERT2
// =========================
function mostrarResultado(tipo, titulo, contenido) {
  Swal.fire({
    icon: tipo,
    title: titulo,
    html: contenido,
    confirmButtonColor: '#8b5cf6'
  });
}

// =========================
// EVENTOS
// =========================
document.addEventListener('DOMContentLoaded', () => {
  
  document.getElementById('btn-ej1').onclick = async () => {
    try {
      const persona = await promesaBaseDatos();
      mostrarResultado('success', '✅ Persona BD', persona.toString());
    } catch(e) {
      mostrarResultado('error', '❌ Error', e);
    }
  };
  
  document.getElementById('btn-ej2').onclick = async () => {
    try {
      const hora = await promesaHoraSistema();
      mostrarResultado('success', '✅ Hora OK', `<h3>${hora}</h3>`);
    } catch(e) {
      mostrarResultado('error', '❌ Hora Rechazada', e);
    }
  };
  
  document.getElementById('btn-ej3').onclick = async () => {
    try {
      const resultado = await promesaPesada();
      mostrarResultado('info', '📊 Tarea Pesada', resultado);
    } catch(e) {
      mostrarResultado('error', '❌ Error', e);
    }
  };
});
