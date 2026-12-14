// Niveles y areas reales del hospital con estaciones de trabajo informaticas (P10 a S6)
export const HOSPITAL_AREAS = [
  'P10 - Dirección, Administración y RRHH',
  'P7 - Consulta Externa (Neurología, Cardiología, Medicina Interna)',
  'P6 - Odontología y Consulta Externa (Cirugía, Traumatología)',
  'P5 - Consulta Externa (Nefrología, Ginecología, Urología)',
  'P4 - Emergencia Obstétrica y Servicio de Obstetricia',
  'P3 - UCI, Área Quirúrgica y Central de Suministros',
  'P2 - Hospitalización (Ginecología, Cirugía y Traumatología)',
  'P1 - Central de Citas y Hospitalización Medicina Interna',
  'PB - Emergencia, Traumashock, Laboratorio, Banco de Sangre y Farmacia',
  'S2 - Servicio de Imagenología (Rayos X, TAC, RM, Ecografía)',
  'S3 - Almacenes (Farmacia, General, Bienes Nacionales) y Epidemiología',
  'S4 - Servicio de Nutrición, Dietética y Lavandería',
  'S5 - Información y Estadísticas de Salud, Ingeniería y Electromedicina',
  'S6 - Vestuarios y Cuadra de Entes Policiales',
] as const;

export const DEFAULT_HOSPITAL_AREA = HOSPITAL_AREAS[1];

// Ubicaciones del departamento de TI
export const IT_ADMIN_AREA = 'Sótano 3 - Jefatura y Administración TI';
export const IT_SUPPORT_AREA = 'Sótano 1 - Soporte Técnico TI';

export const IT_DEPARTMENTS = [
  IT_ADMIN_AREA,
  IT_SUPPORT_AREA,
] as const;

export const OTHER_AREA_VALUE = '__OTRA__';
