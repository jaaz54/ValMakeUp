document.addEventListener('DOMContentLoaded', () => {
  cargarCarrito();

  const botonesAgregar = document.getElementsByClassName('agregar-carrito');
  for (let i = 0; i < botonesAgregar.length; i++) {
    botonesAgregar[i].addEventListener('click', agregarProducto);
  }

  document.getElementById('vaciar-carrito').addEventListener('click', () => {
    localStorage.removeItem('carrito');
    cargarCarrito();
  });

  document.querySelector('.carrito-icono').addEventListener('click', () => {
    document.querySelector('.carrito-contenido').classList.toggle('oculto');
  });
  document.getElementById('finalizar-compra').addEventListener('click', () => {
  window.location.href = 'finalizar.html';
});

});

function agregarProducto(event) {
  const producto = {
    id: event.target.getAttribute('data-id'),
    nombre: event.target.getAttribute('data-nombre'),
    precio: parseFloat(event.target.getAttribute('data-precio'))
  };

  let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
  carrito.push(producto);
  localStorage.setItem('carrito', JSON.stringify(carrito));
  cargarCarrito();

  // 👇 Agregamos esto
  mostrarAlertaProducto();
  animarIconoCarrito();
}


function eliminarProducto(index) {
  let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
  carrito.splice(index, 1); // Elimina 1 elemento en la posición index
  localStorage.setItem('carrito', JSON.stringify(carrito));
  cargarCarrito();
}

function cargarCarrito() {
  const lista = document.getElementById('lista-carrito');
  const totalSpan = document.getElementById('total-carrito');
  const contador = document.getElementById('contador-carrito');

  let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

  lista.innerHTML = '';
  let total = 0;

  carrito.forEach((item, index) => {
    const li = document.createElement('li');
    li.innerHTML = `
      ${item.nombre} - $${item.precio}
      <button class="eliminar-item" data-index="${index}">❌</button>
    `;
    lista.appendChild(li);
    total += item.precio;
  });

  totalSpan.textContent = total.toFixed(2);
  contador.textContent = carrito.length;

  // Agregar eventos a los botones de eliminar
  const botonesEliminar = document.getElementsByClassName('eliminar-item');
  for (let i = 0; i < botonesEliminar.length; i++) {
    botonesEliminar[i].addEventListener('click', (e) => {
      const index = e.target.getAttribute('data-index');
      eliminarProducto(index);
    });
  }
}
function mostrarAlertaProducto() {
  const alerta = document.getElementById('alerta-producto');
  alerta.classList.remove('oculto');
  alerta.classList.add('mostrar');

  setTimeout(() => {
    alerta.classList.remove('mostrar');
    alerta.classList.add('oculto');
  }, 2000); // desaparece en 2 segundos
}

function animarIconoCarrito() {
  const icono = document.querySelector('.carrito-icono');
  icono.classList.add('animacion-carrito');
  setTimeout(() => {
    icono.classList.remove('animacion-carrito');
  }, 500);
}
document.addEventListener('DOMContentLoaded', () => {
  const contenedor = document.getElementById('productos-finalizar');
  const totalSpan = document.getElementById('total-finalizar');
  const carrito = JSON.parse(localStorage.getItem('carrito')) || [];

  let total = 0;
  carrito.forEach(prod => {
    const div = document.createElement('div');
    div.className = 'producto-finalizar';
    div.textContent = `${prod.nombre} - $${prod.precio}`;
    contenedor.appendChild(div);
    total += prod.precio;
  });

  totalSpan.textContent = total.toFixed(2);

  document.getElementById('formulario-compra').addEventListener('submit', (e) => {
  const resumen = carrito.map(prod => `${prod.nombre} - $${prod.precio}`).join('\n');
  document.getElementById('detalle-productos').value = resumen;

  // No hacemos e.preventDefault() porque lo enviamos con Formspree
});

});

