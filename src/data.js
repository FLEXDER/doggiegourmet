// Catálogo de productos
// El alimento para gatos está en pausa. Para volver a mostrarlo en todo el sitio
// (catálogo, calculadora, preguntas frecuentes e inventario) cambia esto a true.
export const CATS_ENABLED = false;

export const PRODUCTS = {
  barf: {
    id: 'barf',
    label: 'BARF',
    title: 'Alimento crudo, perfectamente porcionado',
    desc: 'Alimentación biológicamente apropiada formulada por nutriólogos veterinarios. Congelado en su punto máximo de frescura.',
    items: [
      { id: 'barf-original-500', price: 50, name: 'Original', tag: 'Pollo', size: '500 g', sku: 'DG-OR-500', img: 'assets/products/barf-original-500.webp', desc: 'Mezcla BARF a base de pollo con verduras y suplementos. Nuestra fórmula favorita para perros adultos.' },
      { id: 'barf-original-250', price: 25, name: 'Original Perros Chicos', tag: 'Razas pequeñas', size: '250 g', sku: 'DG-OS-250', img: 'assets/products/barf-original-perros-chicos-250.webp', desc: 'Porciones reducidas para razas pequeñas, cachorros y perros toy. La misma fórmula confiable.' },
      { id: 'barf-cats-250', hidden: true, price: 25, name: 'Gatos', tag: 'Felinos', size: '250 g', sku: 'DG-CA-250', img: 'assets/products/barf-gatos-250.webp', desc: 'Balanceado especialmente para nutrición felina, con taurina y carnes altas en proteína.' },
      { id: 'barf-premium-500', price: 60, name: 'Premium', tag: '70% Pollo / 30% Carne', size: '500 g', sku: 'DG-PR-500', img: 'assets/products/barf-premium-500.webp', desc: 'Nuestra mezcla más completa con pollo y carne de res, ideal para perros activos y de alta energía.' },
      { id: 'barf-betabel-500', price: 50, name: 'Original con Betabel', tag: 'Con betabel', size: '500 g', sku: 'DG-BT-500', img: 'assets/products/betabel-500.webp', desc: 'La receta original enriquecida con betabel para más antioxidantes y un pelaje saludable.' },
      // Próximamente: se muestra sin precio ni botón de carrito. Al lanzarlo, quitar soon y poner price.
      { id: 'barf-salmon-500', soon: true, name: 'Salmón', tag: 'Próximamente', size: '500 g', sku: 'DG-SA-500', img: 'assets/products/barf-salmon-500.webp', desc: 'Nueva receta a base de salmón, sin pollo ni carne de res. Muy pronto.' },
    ],
  },
  paletas: {
    id: 'paletas',
    label: 'Paletas',
    title: 'Deliciosas y saludables paletas para refrescar a tu mascota',
    desc: 'Un snack único y diferente.',
    items: [
      { id: 'paleta-platano', price: 45, name: 'Plátano', tag: 'Fruta', size: '90 g', sku: 'DG-PL-PLA', img: 'assets/products/paleta-platano.webp', desc: 'Paleta de plátano natural, dulce y rica en potasio.' },
      { id: 'paleta-zanahoria', price: 45, name: 'Zanahoria', tag: 'Verdura', size: '90 g', sku: 'DG-PL-ZAN', img: 'assets/products/paleta-zanahoria.webp', desc: 'Paleta de zanahoria, crujiente al medio descongelar. Beta-caroteno para una vista sana.' },
      { id: 'paleta-pollo', price: 50, name: 'Pollo', tag: 'Caldo de pollo', size: '90 g', sku: 'DG-PL-POL', img: 'assets/products/paleta-pollo.webp', desc: 'Paleta de caldo de pollo, sabrosa e hidratante para los días calurosos.' },
      { id: 'paleta-higado', price: 50, name: 'Hígado', tag: 'Proteína', size: '90 g', sku: 'DG-PL-HIG', img: 'assets/products/paleta-higado.webp', desc: 'Paleta de hígado — premio favorito de entrenadores y consentido de cualquier perro.' },
    ],
  },
  snacks: {
    id: 'snacks',
    label: 'Snacks',
    title: 'Snacks congelados en forma de huellita',
    desc: 'Bocaditos crujientes y saludables, en las mismas recetas naturales de nuestras paletas pero en un formato más práctico para premiar y consentir.',
    items: [
      { id: 'snack-platano', price: 45, name: 'Plátano', tag: 'Perros y gatos', size: '90 g · 8 huellitas', sku: 'DG-SN-PLA', img: 'assets/products/snacks-platano.webp', desc: 'Snacks congelados de plátano natural — dulces, ricos en potasio y en formato huellita para premios rápidos.' },
      { id: 'snack-zanahoria', price: 45, name: 'Zanahoria', tag: 'Perros y gatos', size: '90 g · 8 huellitas', sku: 'DG-SN-ZAN', img: 'assets/products/snacks-zanahoria.webp', desc: 'Snacks congelados de zanahoria — crujientes al medio descongelar, con beta-caroteno para una vista sana.' },
      { id: 'snack-pollo', price: 50, name: 'Pollo', tag: 'Perros y gatos', size: '90 g · 8 huellitas', sku: 'DG-SN-POL', img: 'assets/products/snacks-pollo.webp', desc: 'Snacks congelados de caldo de pollo — sabrosos e hidratantes, perfectos para entrenamientos o antojos.' },
      { id: 'snack-higado', price: 50, name: 'Hígado', tag: 'Perros y gatos', size: '90 g · 8 huellitas', sku: 'DG-SN-HIG', img: 'assets/products/snacks-higado.webp', desc: 'Snacks congelados de hígado — el premio favorito de entrenadores en un formato huellita irresistible.' },
    ],
  },
  perfumes: {
    id: 'perfumes',
    label: 'Perfumes',
    title: 'Perfumes premium diseñados para consentir a tu mascota',
    desc: 'Con ingredientes seguros para su piel, un aroma delicioso y sin preocupaciones. Inspirados en fragancias de lujo.',
    items: [
      { id: 'perfume-bad-pup', price: 400, name: 'Bad Pup', tag: 'Macho', size: '100 ml', sku: 'DG-PF-BP', img: 'assets/products/perfume-bad-pup.webp', desc: 'Inspirado en Bad Boy. Atrevido, amaderado y moderno.' },
      { id: 'perfume-fur-leather', price: 400, name: 'Fur Leather', tag: 'Macho', size: '100 ml', sku: 'DG-PF-FL', img: 'assets/products/perfume-fur-leather.webp', desc: 'Inspirado en Ombré Leather. Ahumado, refinado y masculino.' },
      { id: 'perfume-dog-sauvage', price: 400, name: 'Dog Sauvage', tag: 'Macho', size: '100 ml', sku: 'DG-PF-DS', img: 'assets/products/perfume-dog-sauvage.webp', desc: 'Inspirado en Sauvage. Fresco, especiado y libre.' },
      { id: 'perfume-woof-girl', price: 400, name: 'Woof Girl', tag: 'Hembra', size: '100 ml', sku: 'DG-PF-WG', img: 'assets/products/perfume-woof-girl.webp', desc: 'Inspirado en Good Girl. Floral, seguro y elegante.' },
      { id: 'perfume-pawer-bomb', price: 400, name: 'Pawer Bomb', tag: 'Hembra', size: '100 ml', sku: 'DG-PF-PB', img: 'assets/products/perfume-pawer-bomb.webp', desc: 'Inspirado en Flower Bomb. Explosión floral y dulce.' },
      { id: 'perfume-la-vie-est-woof', price: 400, name: 'La Vie Est Woof', tag: 'Hembra', size: '100 ml', sku: 'DG-PF-LV', img: 'assets/products/perfume-la-vie-est-woof.webp', desc: 'Inspirado en La Vie Est Belle. Suave, alegre, con iris y praliné.' },
    ],
  },
};

// Los productos marcados con hidden no se muestran ni se cuentan mientras estén en pausa.
for (const key of Object.keys(PRODUCTS)) {
  PRODUCTS[key].items = PRODUCTS[key].items.filter((item) => !item.hidden || CATS_ENABLED);
}

export const CATEGORY_ORDER = ['barf', 'paletas', 'snacks', 'perfumes'];

// =============== Tabla de alimentación BARF (Doggie Gourmet) ===============
// Datos derivados de la guía oficial. bolsasMes asume bolsa de 500g.
// Para razas pequeñas/cachorros se usará la presentación de 250g cuando aplique.
export const FEEDING_TABLE = [
  // peso, adulto (bolsas/mes 500g), joven, cachorro
  { peso: 5,  adulto: 9,  joven: 11.5, cachorro: 14.5 },
  { peso: 10, adulto: 18, joven: 22.5, cachorro: 28 },
  { peso: 12, adulto: 22, joven: 27.5, cachorro: 34 },
  { peso: 15, adulto: 27, joven: 33.5, cachorro: 41.5 },
  { peso: 20, adulto: 36, joven: 45,   cachorro: 56 },
  { peso: 25, adulto: 40, joven: 50,   cachorro: 62 },
  { peso: 30, adulto: 44, joven: 55,   cachorro: 68 },
  { peso: 35, adulto: 48, joven: 60,   cachorro: 74.5 },
  { peso: 40, adulto: 50, joven: 62.5, cachorro: 77.5 },
];

// Multiplicadores por nivel de actividad (sobre la base)
export const ACTIVITY_MULT = {
  baja: 0.9,
  moderada: 1.0,
  alta: 1.15,
};

// Razas (categorización por tamaño esperado para sugerir presentación)
export const BREEDS = [
  'Mestizo / Sin raza',
  'Akita',
  'Akita Americano',
  'Alaskan Malamute',
  'American Bully',
  'American Pitbull Terrier',
  'Basset Hound',
  'Beagle',
  'Bernés de la Montaña',
  'Bichón Frisé',
  'Border Collie',
  'Boston Terrier',
  'Boxer',
  'Bull Terrier',
  'Bulldog Americano',
  'Bulldog Francés',
  'Bulldog Inglés',
  'Bullmastiff',
  'Cane Corso',
  'Cavalier King Charles',
  'Chihuahua',
  'Chow Chow',
  'Cocker Spaniel',
  'Corgi',
  'Dálmata',
  'Doberman',
  'Dogo Argentino',
  'Fox Terrier',
  'French Poodle (Caniche)',
  'Galgo',
  'Golden Retriever',
  'Goldendoodle',
  'Gran Danés',
  'Havanés',
  'Husky Siberiano',
  'Jack Russell Terrier',
  'Labradoodle',
  'Labrador Retriever',
  'Lhasa Apso',
  'Maltés',
  'Maltipoo',
  'Mastín',
  'Pastor Alemán',
  'Pastor Australiano',
  'Pastor Belga Malinois',
  'Pastor Ganadero Australiano (Blue Heeler)',
  'Pastor Inglés',
  'Pekinés',
  'Pinscher Miniatura',
  'Pitbull',
  'Pointer',
  'Pomerania',
  'Pug',
  'Rottweiler',
  'Salchicha (Dachshund)',
  'Samoyedo',
  'San Bernardo',
  'Schnauzer',
  'Schnauzer Miniatura',
  'Setter Irlandés',
  'Shar Pei',
  'Shiba Inu',
  'Shih Tzu',
  'Staffordshire Terrier',
  'Terranova',
  'Vizsla',
  'Weimaraner',
  'West Highland White Terrier',
  'Whippet',
  'Xoloitzcuintle',
  'Yorkshire Terrier',
];

// Razas de gato para la calculadora
export const CAT_BREEDS = [
  'Doméstico / Sin raza',
  'Abisinio',
  'Angora',
  'Azul Ruso',
  'Bengalí',
  'Bombay',
  'Británico de Pelo Corto',
  'Exótico',
  'Himalayo',
  'Maine Coon',
  'Noruego de Bosque',
  'Persa',
  'Ragdoll',
  'Scottish Fold',
  'Siamés',
  'Sphynx',
];
