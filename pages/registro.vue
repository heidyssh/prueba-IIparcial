<script setup lang="ts">
import { reactive, ref } from 'vue'

const ciudades = [
  { id: 1, nombre: 'Tegucigalpa' },
  { id: 2, nombre: 'San Pedro Sula' },
  { id: 3, nombre: 'La Ceiba' },
  { id: 4, nombre: 'Choluteca' }
]

const form = reactive({
  nombre: '',
  email: '',
  edad: '',
  ciudad: '',
  tipoUsuario: '',
  terminos: false
})

const datosGuardados = reactive({
  nombre: '',
  email: '',
  edad: '',
  ciudad: '',
  tipoUsuario: '',
  terminos: false
})

const mostrarError = ref(false)
const mostrarDatos = ref(false)

function guardarRegistro() {
  if (!form.terminos) {
    mostrarError.value = true
    mostrarDatos.value = false
    return
  }

  mostrarError.value = false
  Object.assign(datosGuardados, form)
  mostrarDatos.value = true
}
</script>

<template>
  <main class="pagina">
    <section class="tarjeta">
      <h1>Registro de usuario</h1>
      <form class="formulario" @submit.prevent>
        <div class="campo">
          <label for="nombre">Nombre</label>
          <input
            id="nombre"
            v-model="form.nombre"
            type="text"
            placeholder="Escriba su nombre"
          >
        </div>

        <div class="campo">
          <label for="correo">Correo electrónico</label>
          <input
            id="correo"
            v-model="form.email"
            type="email"
            placeholder="correo@ejemplo.com"
          >
        </div>

        <div class="campo">
          <label for="edad">Edad</label>
          <input
            id="edad"
            v-model="form.edad"
            type="number"
            min="1"
            placeholder="Ingrese su edad"
          >
        </div>

        <div class="campo">
          <label for="ciudad">Ciudad</label>
          <select id="ciudad" v-model="form.ciudad">
            <option disabled value="">Seleccione una ciudad</option>
            <option
              v-for="ciudad in ciudades"
              :key="ciudad.id"
              :value="ciudad.nombre"
            >
              {{ ciudad.nombre }}
            </option>
          </select>
        </div>

        <fieldset class="grupo-opciones">
          <legend>Tipo de usuario</legend>
          <label>
            <input
              v-model="form.tipoUsuario"
              type="radio"
              value="Estudiante"
            >
            Estudiante
          </label>
          <label>
            <input
              v-model="form.tipoUsuario"
              type="radio"
              value="Profesional"
            >
            Profesional
          </label>
        </fieldset>

        <label class="terminos">
          <input v-model="form.terminos" type="checkbox">
          Aceptar términos
        </label>

        <p v-if="mostrarError" class="mensaje-error">
          Debe aceptar los términos para continuar
        </p>

        <button type="button" @click="guardarRegistro">
          Guardar
        </button>
      </form>

    </section>

    <div
      v-if="mostrarDatos"
      class="fondo-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="titulo-modal"
      @click.self="mostrarDatos = false"
    >
      <section class="modal">
        <h2 id="titulo-modal">Información registrada</h2>
        <p><strong>Nombre:</strong> {{ datosGuardados.nombre }}</p>
        <p><strong>Correo:</strong> {{ datosGuardados.email }}</p>
        <p><strong>Edad:</strong> {{ datosGuardados.edad }}</p>
        <p><strong>Ciudad:</strong> {{ datosGuardados.ciudad }}</p>
        <p><strong>Tipo de usuario:</strong> {{ datosGuardados.tipoUsuario }}</p>
        <p><strong>Aceptó términos:</strong> {{ datosGuardados.terminos ? 'Sí' : 'No' }}</p>

        <button type="button" @click="mostrarDatos = false">
          Cerrar
        </button>
      </section>
    </div>
  </main>
</template>

<style scoped>
* {
  box-sizing: border-box;
}

.pagina {
  min-height: 100vh;
  padding: 42px 18px;
  background: #f5efe9;
  color: #33251d;
  font-family: Arial, sans-serif;
  font-size: 18px;
}

.tarjeta {
  width: 100%;
  max-width: 680px;
  margin: 0 auto;
  padding: 36px;
  background: #fffdfb;
  border: 1px solid #cbb7a8;
  border-radius: 10px;
}

h1,
h2 {
  margin-top: 0;
  color: #5c3b28;
}

h1 {
  margin-bottom: 28px;
  font-size: 32px;
}

.formulario,
.campo {
  display: flex;
  flex-direction: column;
}

.formulario {
  gap: 22px;
}

.campo {
  gap: 8px;
}

label,
legend {
  font-weight: 600;
}

input,
select,
button {
  font: inherit;
}

.campo input,
select {
  width: 100%;
  padding: 13px;
  border: 1px solid #b9a291;
  border-radius: 6px;
  background: white;
}

.grupo-opciones {
  display: flex;
  gap: 20px;
  margin: 0;
  padding: 16px;
  border: 1px solid #cbb7a8;
  border-radius: 6px;
}

.grupo-opciones legend {
  padding: 0 5px;
}

.grupo-opciones label,
.terminos {
  display: flex;
  gap: 7px;
  align-items: center;
  font-weight: normal;
}

.mensaje-error {
  margin: -6px 0 0;
  color: #b42318;
  font-size: 16px;
}

button {
  padding: 13px 20px;
  color: white;
  background: #704b35;
  border: 0;
  border-radius: 6px;
  cursor: pointer;
}

button:hover {
  background: #563725;
}

.fondo-modal {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgb(51 37 29 / 55%);
}

.modal {
  width: 100%;
  max-width: 540px;
  padding: 30px;
  background: #fffdfb;
  border: 2px solid #9a7358;
  border-radius: 10px;
  box-shadow: 0 12px 30px rgb(51 37 29 / 25%);
}

.modal h2 {
  font-size: 26px;
}

.modal p {
  margin: 12px 0;
}

.modal button {
  width: 100%;
  margin-top: 14px;
}
</style>
