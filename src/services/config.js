//Fichier de configuration
//.env dans Laravel

const local = 'local';
const prod = 'prod';
const LOCAL_BACK_URL = 'http://localhost:8000';
const env = local;
export const BACK_URL = env==local?LOCAL_BACK_URL:'';
export  const API_URL = LOCAL_BACK_URL+'/api';