-- 1. ENTIDADES DE CATÁLOGO (Dimensiones)

CREATE TABLE Departamento (
    codigo_departamento VARCHAR(5) PRIMARY KEY, -- Ej: 'LP', 'SC'
    departamento_nombre VARCHAR(100) NOT NULL,
    poblacion_estimada INT
);

CREATE TABLE Municipio (
    municipio_id VARCHAR(20) PRIMARY KEY, -- Ej: 'MUN-001'
    codigo_departamento VARCHAR(5) REFERENCES Departamento(codigo_departamento),
    nombre_municipio VARCHAR(100) NOT NULL,
    zona_geografica VARCHAR(50),
    es_capital_departamental BOOLEAN DEFAULT FALSE
);

CREATE TABLE Establecimiento (
    establecimiento_id VARCHAR(20) PRIMARY KEY, -- Ej: 'EST-LP-0001'
    municipio_id VARCHAR(20) REFERENCES Municipio(municipio_id),
    nombre_establecimiento VARCHAR(150) NOT NULL,
    tipo_establecimiento VARCHAR(100),
    nivel_atencion INT,
    zona VARCHAR(100),
    sedes VARCHAR(100),
    red_salud VARCHAR(100),
    latitud DECIMAL(10, 8),
    longitud DECIMAL(11, 8),
    tiene_cadena_frio BOOLEAN DEFAULT FALSE,
    activo BOOLEAN DEFAULT TRUE
);

CREATE TABLE Vacuna (
    vacuna_id VARCHAR(20) PRIMARY KEY, -- Ej: 'VAC-001'
    vacuna_nombre VARCHAR(100) NOT NULL,
    enfermedad_previene VARCHAR(200),
    grupo_pai VARCHAR(100),
    numero_dosis INT,
    dosis_descripcion VARCHAR(100),
    edad_minima_dias INT,
    edad_maxima_dias INT,
    intervalo_minimo_dias INT,
    via_administracion VARCHAR(50),
    sitio_aplicacion VARCHAR(100),
    dosis_ml DECIMAL(5, 2),
    condicion_especial TEXT
);

-- 2. ENTIDAD PACIENTE (Datos Demográficos)

CREATE TABLE Paciente (
    paciente_id VARCHAR(50) PRIMARY KEY,
    documento_identidad VARCHAR(25) UNIQUE NOT NULL,
    nombres VARCHAR(100) NOT NULL,
    primer_apellido VARCHAR(100) NOT NULL,
    segundo_apellido VARCHAR(100),
    genero VARCHAR(20), -- Se recomienda estandarizar a 'M', 'F' o 'Otro'
    fecha_nacimiento DATE NOT NULL,
    municipio_residencia VARCHAR(100),
    es_pueblo_indigena BOOLEAN DEFAULT FALSE,
    comunidad_indigena VARCHAR(150)
);

-- 3. SEGURIDAD (La tabla solicitada por el ingeniero)

CREATE TABLE Usuario (
    usuario_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(150) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL, -- Crucial para el Pentest
    nombre_completo VARCHAR(150),
    rol VARCHAR(50) CHECK (rol IN ('Administrador', 'Personal de Salud', 'Auditor')),
    establecimiento_id VARCHAR(20) REFERENCES Establecimiento(establecimiento_id),
    activo BOOLEAN DEFAULT TRUE,
    creado_en TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. ENTIDAD TRANSACCIONAL (Tabla de Hechos)

CREATE TABLE Registro_Vacunacion (
    registro_id VARCHAR(50) PRIMARY KEY,
    paciente_id VARCHAR(50) REFERENCES Paciente(paciente_id),
    vacuna_id VARCHAR(20) REFERENCES Vacuna(vacuna_id),
    establecimiento_id VARCHAR(20) REFERENCES Establecimiento(establecimiento_id),
    usuario_id UUID REFERENCES Usuario(usuario_id),
    fecha_vacunacion TIMESTAMP WITH TIME ZONE NOT NULL,
    numero_dosis INT,
    lote_vacuna VARCHAR(50),
    temperatura_conservacion DECIMAL(4, 2),
    edad_dias_aplicacion INT,
    via_administracion VARCHAR(50),
    aplicacion_oportuna BOOLEAN,
    origen_datos VARCHAR(50),
    device_id VARCHAR(50),
    sync_timestamp TIMESTAMP WITH TIME ZONE,
    gps_latitud DECIMAL(10, 8),
    gps_longitud DECIMAL(11, 8),
    gps_precision_metros DECIMAL(10, 2),
    observaciones TEXT
);
