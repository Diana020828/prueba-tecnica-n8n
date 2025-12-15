const { Pool } = require('pg');

// Configuración desde docker-compose (puerto 5433)
const pool = new Pool({
  user: process.env.DB_POSTGRES_NON_ROOT_USER || 'tu_usuario',
  host: 'localhost',
  database: process.env.DB_POSTGRES_DB || 'tu_base_datos',
  password: process.env.DB_POSTGRES_NON_ROOT_PASSWORD || 'tu_password',
  port: 5433,
});

// Datos 
const categorias = [
  'Tecnología',
  'Moda',
  'Hogar y Cocina',
  'Deportes',
  'Libros',
  'Juguetes',
  'Alimentos y Bebidas',
  'Belleza y Cuidado Personal',
  'Automotriz',
  'Mascotas'
];

const productosPorCategoria = {
  'Tecnología': [
    { nombre: 'Laptop HP 15"', precio: 1299000 },
    { nombre: 'Mouse Inalámbrico Logitech', precio: 45000 },
    { nombre: 'Teclado Mecánico RGB', precio: 189000 },
    { nombre: 'Monitor Samsung 24"', precio: 549000 },
    { nombre: 'Auriculares Bluetooth Sony', precio: 289000 },
    { nombre: 'Tablet Samsung Galaxy', precio: 899000 },
    { nombre: 'Smartphone Xiaomi', precio: 799000 },
    { nombre: 'Cámara Web Full HD', precio: 129000 }
  ],
  'Moda': [
    { nombre: 'Camiseta Polo', precio: 89000 },
    { nombre: 'Jeans Levi\'s', precio: 179000 },
    { nombre: 'Zapatillas Nike', precio: 329000 },
    { nombre: 'Chaqueta de Cuero', precio: 459000 },
    { nombre: 'Vestido Casual', precio: 149000 },
    { nombre: 'Falda Plisada', precio: 99000 },
    { nombre: 'Suéter de Lana', precio: 139000 }
  ],
  'Hogar y Cocina': [
    { nombre: 'Sofá 3 Puestos', precio: 1499000 },
    { nombre: 'Mesa de Comedor', precio: 899000 },
    { nombre: 'Silla Ergonómica', precio: 349000 },
    { nombre: 'Lámpara de Pie', precio: 129000 },
    { nombre: 'Cortinas Blackout', precio: 89000 },
    { nombre: 'Juego de Sábanas', precio: 119000 },
    { nombre: 'Licuadora Oster', precio: 189000 }
  ],
  'Deportes': [
    { nombre: 'Balón de Fútbol Adidas', precio: 89000 },
    { nombre: 'Raqueta de Tenis Wilson', precio: 329000 },
    { nombre: 'Pesas Ajustables 20kg', precio: 249000 },
    { nombre: 'Bicicleta de Montaña', precio: 1299000 },
    { nombre: 'Casco Protector', precio: 79000 },
    { nombre: 'Guantes de Boxeo', precio: 129000 }
  ],
  'Libros': [
    { nombre: 'Cien Años de Soledad', precio: 49000 },
    { nombre: 'El Principito', precio: 29000 },
    { nombre: 'Steve Jobs Biografía', precio: 79000 },
    { nombre: 'Sapiens', precio: 69000 },
    { nombre: 'Harry Potter Colección', precio: 189000 },
    { nombre: 'Manual de JavaScript', precio: 99000 }
  ],
  'Juguetes': [
    { nombre: 'Muñeca Barbie', precio: 89000 },
    { nombre: 'Carro Control Remoto', precio: 149000 },
    { nombre: 'Puzzle 1000 Piezas', precio: 59000 },
    { nombre: 'Peluche Oso Grande', precio: 79000 },
    { nombre: 'Bloques de Construcción', precio: 129000 },
    { nombre: 'Juego de Mesa Monopoly', precio: 89000 }
  ],
  'Alimentos y Bebidas': [
    { nombre: 'Café Juan Valdez 500g', precio: 29000 },
    { nombre: 'Aceite de Oliva Extra', precio: 39000 },
    { nombre: 'Pasta Italiana 1kg', precio: 12000 },
    { nombre: 'Arroz Premium 5kg', precio: 25000 },
    { nombre: 'Chocolate Jet', precio: 8000 },
    { nombre: 'Jugo Natural 1L', precio: 15000 }
  ],
  'Belleza y Cuidado Personal': [
    { nombre: 'Crema Hidratante Nivea', precio: 45000 },
    { nombre: 'Shampoo Pantene', precio: 32000 },
    { nombre: 'Kit de Maquillaje', precio: 189000 },
    { nombre: 'Perfume Calvin Klein', precio: 249000 },
    { nombre: 'Loción Corporal', precio: 39000 }
  ],
  'Automotriz': [
    { nombre: 'Llanta Michelin R15', precio: 349000 },
    { nombre: 'Aceite Motor Castrol', precio: 89000 },
    { nombre: 'Batería 12V', precio: 329000 },
    { nombre: 'Filtro de Aire', precio: 45000 },
    { nombre: 'Kit Limpieza Auto', precio: 69000 }
  ],
  'Mascotas': [
    { nombre: 'Alimento Perro 10kg', precio: 129000 },
    { nombre: 'Alimento Gato 5kg', precio: 89000 },
    { nombre: 'Juguete Pelota', precio: 25000 },
    { nombre: 'Collar Ajustable', precio: 35000 },
    { nombre: 'Cama para Mascotas', precio: 149000 }
  ]
};

const nombres = [
  'Juan', 'María', 'Carlos', 'Ana', 'Luis', 'Carmen', 'Pedro', 'Laura',
  'Diego', 'Sofía', 'Miguel', 'Isabella', 'Andrés', 'Valentina', 'José',
  'Camila', 'Daniel', 'Daniela', 'David', 'Gabriela', 'Sebastián', 'Natalia',
  'Alejandro', 'Paula', 'Felipe', 'Andrea', 'Santiago', 'Carolina', 'Mateo', 'Juliana'
];

const apellidos = [
  'García', 'Rodríguez', 'López', 'Martínez', 'González', 'Pérez', 'Sánchez',
  'Ramírez', 'Torres', 'Flores', 'Rivera', 'Gómez', 'Díaz', 'Cruz', 'Morales',
  'Jiménez', 'Hernández', 'Ruiz', 'Reyes', 'Álvarez', 'Romero', 'Vargas'
];

const ciudades = [
  'Bogotá', 'Medellín', 'Cali', 'Barranquilla', 'Cartagena',
  'Bucaramanga', 'Pereira', 'Manizales', 'Ibagué', 'Tunja'
];

// Funciones auxiliares
function rand(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randNum(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randDate(start, end) {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

async function seed() {
  const client = await pool.connect();
  
  try {
    await client.query('BEGIN');
    
    console.log(' Limpiando tablas...');
    await client.query('TRUNCATE TABLE sales, products, categories, users RESTART IDENTITY CASCADE');
    
    // 1. Insertar categorías
    console.log('Insertando categorías...');
    const categoryIds = {};
    for (const cat of categorias) {
      const result = await client.query(
        'INSERT INTO categories (name) VALUES ($1) RETURNING id',
        [cat]
      );
      categoryIds[cat] = result.rows[0].id;
    }
    
    // 2. Insertar productos
    console.log('Insertando productos...');
    const productIds = [];
    for (const [categoria, productos] of Object.entries(productosPorCategoria)) {
      for (const prod of productos) {
        const result = await client.query(
          `INSERT INTO products (name, description, price, stock, category_id) 
           VALUES ($1, $2, $3, $4, $5) RETURNING id`,
          [
            prod.nombre,
            `${prod.nombre} de alta calidad`,
            prod.precio,
            randNum(10, 200),
            categoryIds[categoria]
          ]
        );
        productIds.push({
          id: result.rows[0].id,
          categoryId: categoryIds[categoria]
        });
      }
    }
    
    // 3. Insertar 100 usuarios
    console.log('Insertando 100 usuarios...');
    const userIds = [];
    
    for (let i = 0; i < 100; i++) {
      const nombre = rand(nombres);
      const apellido = rand(apellidos);
      const ciudad = rand(ciudades);
      const result = await client.query(
        `INSERT INTO users (name, email, phone, address, registration_date) 
         VALUES ($1, $2, $3, $4, $5) RETURNING id`,
        [
          `${nombre} ${apellido}`,
          `${nombre.toLowerCase()}.${apellido.toLowerCase()}${i}@email.com`,
          `+57${randNum(3000000000, 3999999999)}`,
          `Calle ${randNum(1, 100)} #${randNum(1, 50)}-${randNum(1, 99)}, ${ciudad}`,
          randDate(new Date(2023, 0, 1), new Date(2024, 11, 31))
        ]
      );
      userIds.push(result.rows[0].id);
    }
    
    // 4. Insertar ventas con perfiles variados
    console.log(' Insertando ventas...');
    
    // 30 compradores frecuentes: 15-40 compras
    for (let i = 0; i < 30; i++) {
      const numCompras = randNum(15, 40);
      for (let j = 0; j < numCompras; j++) {
        await insertSale(client, userIds[i], productIds);
      }
    }
    
    // 50 compradores ocasionales: 3-10 compras
    for (let i = 30; i < 80; i++) {
      const numCompras = randNum(3, 10);
      for (let j = 0; j < numCompras; j++) {
        await insertSale(client, userIds[i], productIds);
      }
    }
    
    // 20 usuarios sin compras (índices 80-99)
    
    await client.query('COMMIT');
    console.log('Seeding completado!');
    console.log(`
📊 Resumen:
   - Categorías: ${categorias.length}
   - Productos: ${productIds.length}
   - Usuarios: 100
     • Compradores frecuentes: 30 (15-40 compras)
     • Compradores ocasionales: 50 (3-10 compras)
     • Sin compras: 20
    `);
    
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('❌ Error:', error);
    throw error;
  } finally {
    client.release();
    await pool.end();
  }
}

async function insertSale(client, userId, productIds) {
  const product = rand(productIds);
  const fecha = randDate(new Date(2023, 6, 1), new Date());
  const cantidad = randNum(1, 3);
  
  // Obtener precio del producto
  const priceResult = await client.query(
    'SELECT price FROM products WHERE id = $1',
    [product.id]
  );
  
  const precioUnitario = parseFloat(priceResult.rows[0].price);
  const total = precioUnitario * cantidad;
  
  await client.query(
    `INSERT INTO sales (user_id, product_id, sale_date, total, status) 
     VALUES ($1, $2, $3, $4, $5)`,
    [
      userId,
      product.id,
      fecha,
      total,
      rand(['completed', 'completed', 'completed', 'pending', 'cancelled'])
    ]
  );
}

// Ejecutar
seed().catch(err => {
  console.error('Error fatal:', err);
  process.exit(1);
});
