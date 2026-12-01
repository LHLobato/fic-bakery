import { Product, ProductCategory } from '../types/order';

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Bolos & Tortas',
  'Doces & Confeitaria',
  'Pães & Fornadas',
  'Salgados & Cafeteria',
];

export const PRODUCTS: Product[] = [
  {
    id: 'bolo-trufado',
    name: 'Bolo Trufado 50% Cacau',
    category: 'Bolos & Tortas',
    description:
      'Massa macia de chocolate recheada com ganache trufado 50% cacau e finalizado com cerejas.',
    price: 68.0,
    unit: 'unidade inteira',
    image: '/images/cake10/bolo-trufado.jpg',
  },
  {
    id: 'bolo-cenoura',
    name: 'Bolo Tradicional de Cenoura',
    category: 'Bolos & Tortas',
    description:
      'Receita caseira fofinha coberta com calda brilhante de chocolate, disponível todos os dias no balcão.',
    price: 36.0,
    unit: 'unidade inteira',
    image: '/images/cake10/bolo-cenoura.jpg',
  },
  {
    id: 'bolo-amendoim',
    name: 'Bolo de Amendoim',
    category: 'Bolos & Tortas',
    description:
      'Massa aromática com cobertura cremosa de amendoim e amendoim triturado por cima.',
    price: 38.0,
    unit: 'unidade inteira',
    image: '/images/cake10/bolo-amendoim.jpg',
    imagePosition: '50% 80%',
  },
  {
    id: 'camafeu-nozes',
    name: 'Camafeu de Nozes (6 un)',
    category: 'Doces & Confeitaria',
    description:
      'Doces finos banhados no chocolate branco e ao leite, finalizados com metade de noz inteira.',
    price: 32.0,
    unit: 'caixa 6 un',
    image: '/images/cake10/camafeu-nozes.jpg',
  },
  {
    id: 'bomba-chocolate',
    name: 'Bomba de Chocolate',
    category: 'Doces & Confeitaria',
    description:
      'Massa choux leve recheada com creme cremoso e cobertura generosa de chocolate.',
    price: 11.0,
    unit: 'unidade',
    image: '/images/cake10/bomba-chocolate.jpg',
  },
  {
    id: 'bombinha-limao',
    name: 'Bomba de Limão com Raspas',
    category: 'Doces & Confeitaria',
    description:
      'Versão cítrica refrescante com cobertura cremosa de limão e raspas frescas da fruta.',
    price: 11.5,
    unit: 'unidade',
    image: '/images/cake10/bombinha-limao.jpg',
    imagePosition: '55% 65%',
  },
  {
    id: 'tortinhas-frutas',
    name: 'Trio de Tortinhas de Frutas',
    category: 'Doces & Confeitaria',
    description:
      'Base crocante de massa doce com creme de confeiteiro e frutas frescas da estação.',
    price: 24.0,
    unit: 'kit 3 un',
    image: '/images/cake10/tortinhas-frutas.jpg',
  },
  {
    id: 'sonho-creme',
    name: 'Sonho de Creme Tradicional',
    category: 'Doces & Confeitaria',
    description:
      'Massa macia e dourada bem recheada com creme de baunilha da casa e açúcar fino.',
    price: 9.5,
    unit: 'unidade',
    image: '/images/cake10/sonho-creme.jpg',
  },
  {
    id: 'donuts-chocolate',
    name: 'Donuts de Chocolate e Confeitos',
    category: 'Doces & Confeitaria',
    description:
      'Rosquinha fofa coberta com chocolate ao leite, raspas ou granulado colorido.',
    price: 10.0,
    unit: 'unidade',
    image: '/images/cake10/donuts.jpg',
    imagePosition: '42% 65%',
  },
  {
    id: 'pao-frances',
    name: 'Pão Francês Quentinho (pack 6 un)',
    category: 'Pães & Fornadas',
    description:
      'Casquinha crocante e miolo leve, assado continuamente e embalado no saquinho da Cake10.',
    price: 6.5,
    unit: 'pack 6 un',
    image: '/images/cake10/hero-paes.jpg',
  },
  {
    id: 'pao-casadinho',
    name: 'Pão Casadinho (2 un)',
    category: 'Pães & Fornadas',
    description:
      'Dupla doce clássica da vitrine: opção caramelizada e versão coberta com chocolate e coco.',
    price: 14.0,
    unit: 'par 2 un',
    image: '/images/cake10/pao-casadinho.jpg',
  },
  {
    id: 'baguete-recheada',
    name: 'Baguete Recheada com Tomate e Ervas',
    category: 'Salgados & Cafeteria',
    description:
      'Pão assado com queijo derretido, tomate temperado e ervas finas, ideal para compartilhar.',
    price: 19.5,
    unit: 'unidade',
    image: '/images/cake10/baguete-recheada.jpg',
  },
  {
    id: 'combo-cafe-chapa',
    name: 'Pão na Chapa + Chocolate Quente',
    category: 'Salgados & Cafeteria',
    description:
      'Pão tostado com requeijão douradinho servido com chocolate quente cremoso e chantilly.',
    price: 21.0,
    unit: 'combo',
    image: '/images/cake10/cafe-chapa.jpg',
    imagePosition: '50% 45%',
  },
];
