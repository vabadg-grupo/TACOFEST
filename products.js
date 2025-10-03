const menuItems = [
  {
    nombre: "Tacos al Pastor",
    categoria: "Tacos y Burritos",
    descripcion: "Carne de cerdo marinada en achiote, servida con piña, cebolla y cilantro.",
    precio: 1.50, 
    imagen: "https://i.pinimg.com/736x/bf/51/5f/bf515f01b78701d2702625327e079be1.jpg"
  },
  {
    nombre: "Burrito de Carnitas",
    categoria: "Tacos y Burritos",
    descripcion: "Tortilla grande rellena de carne de cerdo confitada, arroz, frijoles y queso.",
    precio: 10.99,
    imagen: "https://i.pinimg.com/1200x/3b/87/fd/3b87fd9d6521e8dea8746618ecce3ee7.jpg"
  },
  {
    nombre: "Enchiladas Verdes",
    categoria: "Tacos y Burritos",
    descripcion: "Tortillas rellenas de pollo, bañadas en salsa verde de tomatillo.",
    precio: 12.50,
    imagen: "https://i.pinimg.com/736x/71/97/94/719794b7af5c8aab3af4f783361e0da5.jpg"
  },
  {
    nombre: "Quesadillas de Huitlacoche",
    categoria: "Tacos y Burritos",
    descripcion: "Tortillas de maíz rellenas de queso y huitlacoche salteado.",
    precio: 9.50,
    imagen: "https://i.pinimg.com/736x/2b/e2/36/2be236d8e54f88834f7b6e5b530d1969.jpg"
  },
  {
    nombre: "Guacamole Clásico",
    categoria: "Entradas y Antojitos",
    descripcion: "Aguacate machacado con tomate, cebolla, cilantro y chile. Servido con totopos.",
    precio: 7.00,
    imagen: "https://i.pinimg.com/1200x/cc/08/47/cc084710d4db9cdda08c27b0c9c286e4.jpg"
  },
  {
    nombre: "Elote en Vaso (Esquites)",
    categoria: "Entradas y Antojitos",
    descripcion: "Granos de maíz cocidos con mayonesa, queso cotija, limón y chile en polvo.",
    precio: 5.00,
    imagen: "https://i.pinimg.com/1200x/21/d0/2f/21d02f187a7db8f956af4b7ea11bd340.jpg"
  },
  {
    nombre: "Tostadas de Tinga",
    categoria: "Entradas y Antojitos",
    descripcion: "Tostadas de maíz crujientes cubiertas con pollo deshebrado en salsa de chipotle.",
    precio: 3.50, 
    imagen: "https://i.pinimg.com/1200x/a8/f8/40/a8f84011c00dc4d8f911828b39e7a21e.jpg"
  },
  {
    nombre: "Flautas de Pollo",
    categoria: "Entradas y Antojitos",
    descripcion: "Tortillas de maíz enrolladas y fritas, rellenas de pollo. Bañadas en crema y queso.",
    precio: 9.00,
    imagen: "https://i.pinimg.com/1200x/5d/32/00/5d3200d74438ef3dbfd41e9501af5f5c.jpg"
  },
  {
    nombre: "Sopa Azteca (Tortilla)",
    categoria: "Platos Fuertes",
    descripcion: "Caldo de pollo con tiras de tortilla frita, aguacate, queso y crema.",
    precio: 6.50,
    imagen: "https://i.pinimg.com/736x/46/56/5f/46565f3d98156f6bf58ce11533583e39.jpg"
  },
  {
    nombre: "Pozole Rojo",
    categoria: "Platos Fuertes",
    descripcion: "Estofado tradicional de maíz cacahuazintle y carne de cerdo con chiles guajillos.",
    precio: 13.00,
    imagen: "https://i.pinimg.com/1200x/3b/a8/10/3ba8108c7e534d98fbfd0c238a95054c.jpg"
  },
  {
    nombre: "Chiles en Nogada",
    categoria: "Platos Fuertes",
    descripcion: "Chiles poblanos rellenos de picadillo de frutas y cubiertos con salsa de nuez.",
    precio: 16.99,
    imagen: "https://i.pinimg.com/1200x/0e/4b/96/0e4b96ea971c509e8dacfd86f1d29885.jpg"
  },
  {
    nombre: "Fajitas de Arrachera",
    categoria: "Platos Fuertes",
    descripcion: "Tiras de carne de res marinada, pimientos y cebolla. Se acompañan con tortillas.",
    precio: 18.50,
    imagen: "https://i.pinimg.com/736x/fb/15/cb/fb15cb9823d54f4fafe000f7976f5a85.jpg"
  },
  {
    nombre: "Mole Poblano",
    categoria: "Platos Fuertes",
    descripcion: "Pieza de pollo bañada en la compleja salsa de chiles, especias y chocolate. Con arroz.",
    precio: 14.00,
    imagen: "https://i.pinimg.com/1200x/cc/f0/14/ccf014ec4fa7b3db5507074f3c09fe4d.jpg"
  },
  {
    nombre: "Tamales de Elote",
    categoria: "Postres y Tamales",
    descripcion: "Masa de maíz dulce y cremosa, envuelta en hoja de maíz y cocida al vapor.",
    precio: 4.00, 
    imagen: "https://i.pinimg.com/1200x/e9/10/87/e9108734b0ec4d3bafc08791468df1c6.jpg" 
  }
];


const container = document.getElementById("food-container");

function createFoodCardHTML(item) {
    return `
        <div class="food-card">
            <img src="${item.imagen}" alt="${item.nombre}" class="food-image">
            <div class="card-content">
                <h3 class="food-title">${item.nombre}</h3>
                <p class="food-description">${item.descripcion}</p>
                <div class="card-footer">
                    <span class="food-price">$${item.precio.toFixed(2)}</span>
                    <button class="order-button">Pedir Ahora</button>
                </div>
            </div>
        </div>
    `;
}

function mostrarCategoriaSeleccionada(category) {
    const filteredItems = menuItems.filter(item => item.categoria === category);
    const cardsHTML = filteredItems.map(createFoodCardHTML).join('');
    container.innerHTML = cardsHTML;
}

const buttons = document.querySelectorAll('.btn-menu');
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const category = button.dataset.category;
        mostrarCategoriaSeleccionada(category);
    });
});

mostrarCategoriaSeleccionada('Tacos y Burritos');


