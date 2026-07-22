export interface Dish {
  nombre: string;
  descripcion?: string;
  imagen?: string;
  precio: string;
}

export interface Category {
  id: string;
  nombre: string;
  items: Dish[];
}

export const DEFAULT_MENU_DATA: Category[] = [
  {
    id: "menu-del-dia-entradas",
    nombre: "📋 Menú del Día - Entradas",
    items: [
      {
        nombre: "Sopa a la minuta",
        descripcion: "Sopa reconfortante y casera, servida caliente como opción de entrada del Menú del Día.",
        precio: "Incluido en Menú S/.12 / S/.14",
        imagen: ""
      },
      {
        nombre: "Ceviche de Entrada",
        descripcion: "Ceviche fresco de pescado preparado al momento, entrada marina del Menú del Día.",
        precio: "Incluido en Menú S/.12 / S/.14",
        imagen: ""
      },
      {
        nombre: "Causa de atún",
        descripcion: "Suave masa de papa amarilla rellena de atún fresco y mayonesa.",
        precio: "Incluido en Menú S/.12 / S/.14",
        imagen: ""
      },
      {
        nombre: "Ensalada de palta",
        descripcion: "Ensalada fresca de vegetales de temporada acompañados de palta laminada.",
        precio: "Incluido en Menú S/.12 / S/.14",
        imagen: ""
      },
      {
        nombre: "Tamal con salsa criolla",
        descripcion: "Tradicional tamal de maíz servido caliente con salsa criolla jugosa.",
        precio: "Incluido en Menú S/.12 / S/.14",
        imagen: ""
      },
      {
        nombre: "Ocopa",
        descripcion: "Papas sancochadas bañadas en cremosa y sabrosa salsa de ocopa tradicional.",
        precio: "Incluido en Menú S/.12 / S/.14",
        imagen: ""
      }
    ]
  },
  {
    id: "menu-del-dia-fondos",
    nombre: "🍲 Menú del Día - Platos de Fondo",
    items: [
      {
        nombre: "Arroz tapado a lo pobre",
        descripcion: "Sabroso relleno de carne picada sazonada moldeada con arroz, acompañado de plátano frito y huevo montado.",
        precio: "Incluido en Menú S/.12 / S/.14",
        imagen: ""
      },
      {
        nombre: "Pollo al horno con alverjita",
        descripcion: "Presa de pollo dorada al horno bañada en su jugo, acompañada de guiso de alverjitas y arroz.",
        precio: "Incluido en Menú S/.12 / S/.14",
        imagen: ""
      },
      {
        nombre: "Pavita a la olla con pepián de choclo",
        descripcion: "Tierna pavita guisada a la olla servida sobre reconfortante pepián de choclo fresco.",
        precio: "Incluido en Menú S/.12 / S/.14",
        imagen: ""
      },
      {
        nombre: "Tallarín con cau cau",
        descripcion: "Combinación criolla de tallarines jugosos con sabroso cau cau tradicional de mondonguito.",
        precio: "Incluido en Menú S/.12 / S/.14",
        imagen: ""
      },
      {
        nombre: "Pollada con ocopa",
        descripcion: "Porción de pollo frito estilo pollada sazonado a las finas especias, acompañado de salsa ocopa.",
        precio: "Incluido en Menú S/.12 / S/.14",
        imagen: ""
      },
      {
        nombre: "Pollo al horno con papas",
        descripcion: "Pollo sazonado y horneado al punto, servido con papas doradas y arroz blanco.",
        precio: "Incluido en Menú S/.12 / S/.14",
        imagen: ""
      },
      {
        nombre: "Pavita a la olla con alverjita",
        descripcion: "Jugosa jugosita pavita a la olla acompañada de su guisado de alverjitas.",
        precio: "Incluido en Menú S/.12 / S/.14",
        imagen: ""
      },
      {
        nombre: "Pescado frito con alverjita",
        descripcion: "Filete de pescado crujiente frito al momento con guarnición de alverjitas.",
        precio: "Incluido en Menú S/.12 / S/.14",
        imagen: ""
      },
      {
        nombre: "Chuleta con papas fritas",
        descripcion: "Chuleta de cerdo dorada a la plancha servida con crujientes papas fritas.",
        precio: "Incluido en Menú S/.12 / S/.14",
        imagen: ""
      },
      {
        nombre: "Bistec con papas fritas",
        descripcion: "Jugoso bistec de res a la plancha acompañado de papas fritas crocantes y arroz.",
        precio: "Incluido en Menú S/.12 / S/.14",
        imagen: ""
      },
      {
        nombre: "Pechuga con papas fritas",
        descripcion: "Filete de pechuga de pollo a la plancha acompañado de papas fritas.",
        precio: "Incluido en Menú S/.12 / S/.14",
        imagen: ""
      },
      {
        nombre: "Ensalada fresca con pechuga",
        descripcion: "Opción ligera de pechuga de pollo a la plancha acompañada de abundante ensalada fresca.",
        precio: "Incluido en Menú S/.12 / S/.14",
        imagen: ""
      },
      {
        nombre: "Pechuga con papas sancochadas",
        descripcion: "Filete de pechuga a la plancha servido con saludables papas sancochadas.",
        precio: "Incluido en Menú S/.12 / S/.14",
        imagen: ""
      }
    ]
  },
  {
    id: "marinos",
    nombre: "🐟 Marinos",
    items: [
      {
        nombre: "Ceviche de pescado",
        descripcion: "Pescado fresco marinando en zumo de limón de pica, ají limo, cebolla roja, camote y choclo.",
        precio: "S/.20.00",
        imagen: ""
      },
      {
        nombre: "Ceviche mixto",
        descripcion: "Pescado fresco y mixtura de mariscos (calamar, langostino) marinados con zumo de limón natural.",
        precio: "S/.28.00",
        imagen: ""
      },
      {
        nombre: "Arroz con mariscos",
        descripcion: "Arroz granado y sazonado al ají amarillo con abundante mixtura de mariscos jugosos y sarza criolla.",
        precio: "S/.20.00",
        imagen: ""
      },
      {
        nombre: "Chaufa de mariscos",
        descripcion: "Arroz chaufa al wok salteado a fuego vivo con variedad de mariscos, cebollita china y sillao.",
        precio: "S/.20.00",
        imagen: ""
      },
      {
        nombre: "Chicharrón de pescado",
        descripcion: "Trozos crocantes de pescado fritos al punto óptimo, acompañados de yucas doradas y sarza criolla.",
        precio: "S/.18.00",
        imagen: ""
      },
      {
        nombre: "Chicharrón de calamar",
        descripcion: "Aros de calamar empanizados y fritos crocantes, servidos con yucas y salsa tártara de la casa.",
        precio: "S/.25.00",
        imagen: ""
      },
      {
        nombre: "Jalea de pescado",
        descripcion: "Filetes de pescado crocantes cubiertos con una generosa salsa criolla con zarza de cebolla y tomate.",
        precio: "S/.20.00",
        imagen: ""
      },
      {
        nombre: "Jalea mixta",
        descripcion: "Abundante fritura de pescado y mariscos variados, yucas fritas, canchita serrana y sarza criolla.",
        precio: "S/.28.00",
        imagen: ""
      },
      {
        nombre: "Dúo marino",
        descripcion: "Espectacular combinación de dos clásicos marinos: Ceviche de Pescado + Arroz con Mariscos o Chicharrón.",
        precio: "S/.28.00",
        imagen: ""
      },
      {
        nombre: "Trío marino",
        descripcion: "El banquete marino definitivo: Ceviche de Pescado + Arroz con Mariscos + Chicharrón Crocante.",
        precio: "S/.35.00",
        imagen: ""
      }
    ]
  },
  {
    id: "criollos",
    nombre: "🍛 Criollos",
    items: [
      {
        nombre: "Lomo saltado",
        descripcion: "Jugosos trozos de lomo salteados al wok con cebolla, tomate, ají amarillo y sillao, servidos con papas y arroz.",
        precio: "S/.15.00",
        imagen: ""
      },
      {
        nombre: "Lomo saltado a lo pobre",
        descripcion: "Clásico lomo saltado flameado acompañado de huevo frito montado, plátanos fritos, papas y arroz.",
        precio: "S/.20.00",
        imagen: ""
      },
      {
        nombre: "Lomo con chaufa",
        descripcion: "Sabroso lomo saltado criollo servido sobre una generosa porción de arroz chaufa oriental.",
        precio: "S/.18.00",
        imagen: ""
      },
      {
        nombre: "Saltado de pollo",
        descripcion: "Trozos de pechuga de pollo salteados al fuego fuerte con verduras frescas y salsa de la casa.",
        precio: "S/.15.00",
        imagen: ""
      },
      {
        nombre: "Saltado de pollo a lo pobre",
        descripcion: "Saltado de pollo jugoso servido a lo pobre con huevo frito, plátanos fritos y papas crocantes.",
        precio: "S/.20.00",
        imagen: ""
      },
      {
        nombre: "Chicharrón de pollo",
        descripcion: "Trozos dorados y crocantes de pollo marinados al estilo peruano, servidos con papas fritas.",
        precio: "S/.15.00",
        imagen: ""
      },
      {
        nombre: "Chicharrón de pescado con yuca",
        descripcion: "Crujientes trozos de pescado acompanados de suaves yucas doradas y salsa criolla.",
        precio: "S/.20.00",
        imagen: ""
      },
      {
        nombre: "Trucha frita con yuca",
        descripcion: "Trucha fresca frita y dorada a la perfección, servida con yucas fritas y ensalada.",
        precio: "S/.15.00",
        imagen: ""
      },
      {
        nombre: "Chaufa de pollo o carne",
        descripcion: "Arroz chaufa al wok salteado con pollo o carne de res, cebollita china, tortilla de huevo y sillao.",
        precio: "S/.13.00",
        imagen: ""
      },
      {
        nombre: "Chaufa de chancho",
        descripcion: "Arroz chaufa preparado con trozos de sabrosa carne de chancho doradita.",
        precio: "S/.13.00",
        imagen: ""
      },
      {
        nombre: "Chaufa de mariscos",
        descripcion: "Arroz chaufa aromático preparado con mixtura de mariscos frescos.",
        precio: "S/.20.00",
        imagen: ""
      },
      {
        nombre: "Chaufa amazónico",
        descripcion: "Especialidad amazónica de chaufa salteado con sazón regional única.",
        precio: "S/.20.00",
        imagen: ""
      },
      {
        nombre: "Chaufa a lo pobre",
        descripcion: "Arroz chaufa servido con su huevo frito montado y plátano bellaco frito.",
        precio: "S/.18.00",
        imagen: ""
      },
      {
        nombre: "Tallarín saltado de pollo o carne",
        descripcion: "Fideos tallarín salteados al wok con verduras, cebolla, tomate y pollo o carne jugosa.",
        precio: "S/.15.00",
        imagen: ""
      },
      {
        nombre: "Tallarines verdes con pechuga",
        descripcion: "Tallarines bañados en rica salsa verde a la albahaca y espinaca con pechuga a la plancha.",
        precio: "S/.18.00",
        imagen: ""
      },
      {
        nombre: "Bistec a lo pobre",
        descripcion: "Bistec de res a la plancha con papas fritas, arroz, huevo frito y plátanos maduros fritos.",
        precio: "S/.18.00",
        imagen: ""
      },
      {
        nombre: "Chuleta a lo pobre",
        descripcion: "Jugosa chuleta de cerdo servida a lo pobre con huevo, plátano frito y papas fritas.",
        precio: "S/.18.00",
        imagen: ""
      },
      {
        nombre: "Pechuga a lo pobre",
        descripcion: "Filete de pechuga de pollo servido con huevo frito, plátanos fritos y papas fritas.",
        precio: "S/.18.00",
        imagen: ""
      },
      {
        nombre: "Pechuga con papas fritas",
        descripcion: "Pechuga de pollo a la plancha servida con papas fritas calientes y arroz.",
        precio: "S/.12.00",
        imagen: ""
      },
      {
        nombre: "Chuleta con papas fritas",
        descripcion: "Chuleta de cerdo dorada servida con papas fritas crocantes.",
        precio: "S/.12.00",
        imagen: ""
      }
    ]
  },
  {
    id: "broaster",
    nombre: "🍗 Broaster",
    items: [
      {
        nombre: "Alitas broaster",
        descripcion: "Crocantes alitas de pollo preparadas con empanizado especial broaster de la casa.",
        precio: "S/.10.00",
        imagen: ""
      },
      {
        nombre: "Alita + papa + chaufa",
        descripcion: "Combo de alita broaster crujiente acompañada de papas fritas y arroz chaufa calentito.",
        precio: "S/.14.00",
        imagen: ""
      },
      {
        nombre: "Broaster + papas fritas",
        descripcion: "Pieza abundante de pollo broaster súper crocante con papas fritas.",
        precio: "S/.15.00",
        imagen: ""
      },
      {
        nombre: "Broaster + papas fritas + chaufa",
        descripcion: "El combo completo: Pieza de pollo broaster crujiente, papas fritas y arroz chaufa sabroso.",
        precio: "S/.15.00",
        imagen: ""
      }
    ]
  },
  {
    id: "mix-la-estacion",
    nombre: "🌴 Mix La Estación",
    items: [
      {
        nombre: "Cecina + chorizo + plátano",
        descripcion: "Combinación amazónica clásica con auténtica cecina ahumada, chorizo regional y plátano frito.",
        precio: "S/.18.00",
        imagen: ""
      },
      {
        nombre: "Lomo saltado a lo pobre",
        descripcion: "Lomo salteado a fuego alto servido en presentación completa a lo pobre.",
        precio: "S/.20.00",
        imagen: ""
      },
      {
        nombre: "Lomo saltado",
        descripcion: "Clásico lomo saltado con sazón de la estación.",
        precio: "S/.15.00",
        imagen: ""
      }
    ]
  },
  {
    id: "caldos",
    nombre: "🥣 Caldos",
    items: [
      {
        nombre: "Caldo con presa",
        descripcion: "Caldo casero concentrado y reconfortante preparado con su presa entera de carne.",
        precio: "S/.10.00",
        imagen: ""
      },
      {
        nombre: "Súper caldo de gallina",
        descripcion: "Tradicional caldo de gallina peruano reconfortante, con fideos, huevo sancochado y kion.",
        precio: "S/.15.00",
        imagen: ""
      }
    ]
  },
  {
    id: "bebidas",
    nombre: "🥤 Bebidas & Refrescos",
    items: [
      {
        nombre: "Chicha Morada",
        descripcion: "Refrescante chicha morada natural preparada con maíz morado, piña, manzana y canela.",
        precio: "Consultar",
        imagen: ""
      },
      {
        nombre: "Refresco de Maracuyá",
        descripcion: "Jugo helado de pura pulpa de maracuyá agridulce y refrescante.",
        precio: "Consultar",
        imagen: ""
      },
      {
        nombre: "Gaseosas",
        descripcion: "Gaseosas heladas en variedad de marcas y presentaciones (Inca Kola, Coca Cola, etc.).",
        precio: "Consultar",
        imagen: ""
      },
      {
        nombre: "Tragos y Cócteles",
        descripcion: "Variedad de tragos preparados y cócteles de la casa para acompañar tus platos.",
        precio: "Consultar",
        imagen: ""
      },
      {
        nombre: "Jugos Surtidos",
        descripcion: "Jugos naturales preparados al instante con frutas de estación.",
        precio: "Consultar",
        imagen: ""
      },
      {
        nombre: "Café Caliente",
        descripcion: "Café pasado aroma intenso ideal para acompañar tus mañanas o tardes.",
        precio: "Consultar",
        imagen: ""
      },
      {
        nombre: "Infusiones",
        descripcion: "Té, manzanilla, anís y finas yerbas calientes.",
        precio: "Consultar",
        imagen: ""
      }
    ]
  },
  {
    id: "condiciones-venta",
    nombre: "📦 Condiciones y Delivery",
    items: [
      {
        nombre: "Envase para llevar",
        descripcion: "Recargo por envase descartable hermético para pedidos del menú o platos para llevar.",
        precio: "S/.1.00",
        imagen: ""
      },
      {
        nombre: "Delivery Gratis",
        descripcion: "¡Servicio de delivery gratis para tu pedido! Escríbenos directamente al WhatsApp 987 091 127.",
        precio: "¡Gratis!",
        imagen: ""
      }
    ]
  }
];
