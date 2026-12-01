import axios from 'axios';

const API_URL = 'http://localhost:3001/productos';

export const getProductos = () => axios.get(API_URL);
export const crearProducto = (producto) => axios.post(API_URL, producto);
