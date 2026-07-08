import { config } from "dotenv";
import { DataSource } from "typeorm";
import { Cargo } from "../modules/users/entities/cargo.entity";
import { Departamento } from "../modules/users/entities/departamento.entity";
import { Empleado } from "../modules/users/entities/user.entity";
import { Asistencia } from "../modules/users/entities/asistencia.entity";
import { Evaluacion } from "../modules/users/entities/evaluacion.entity";
import { HistorialLaboral } from "../modules/users/entities/historial-laboral.entity";
import { Nomina } from "../modules/users/entities/nomina.entity";
import { Permisos } from "../modules/users/entities/permisos.entity";
import { Usuario } from "../modules/users/entities/usuario.entity";
import { Vacaciones } from "../modules/users/entities/vacaciones.entity";

const env = process.env.NODE_ENV || 'development';
config({
    override: true,
    path: `.env.${env}`,
});

const dataSource = new DataSource({
    type: 'postgres',
    host: process.env.HOST,
    port: +process.env.PORT!,
    username: process.env.USERNAME,
    password: process.env.PASSWORD,
    database: process.env.DATABASE,
    entities: ['src/**/*.entity{.ts,.js}'],
    synchronize: false,
});

const cargos = [
    { nombre: 'Desarrollador Senior', descripcion: 'Desarrollador de software con experiencia avanzada', salario_base: 1500 },
    { nombre: 'Desarrollador Junior', descripcion: 'Desarrollador de software en formación', salario_base: 800 },
    { nombre: 'Analista de Sistemas', descripcion: 'Analista de requerimientos y sistemas', salario_base: 1200 },
    { nombre: 'Gerente de Proyecto', descripcion: 'Gestor de proyectos de software', salario_base: 2000 },
    { nombre: 'Arquitecto de Software', descripcion: 'Diseñador de arquitectura de sistemas', salario_base: 1800 },
    { nombre: 'QA Engineer', descripcion: 'Ingeniero de calidad de software', salario_base: 1100 },
    { nombre: 'DevOps Engineer', descripcion: 'Ingeniero de operaciones y desarrollo', salario_base: 1400 },
    { nombre: 'Scrum Master', descripcion: 'Facilitador de metodologías ágiles', salario_base: 1300 },
    { nombre: 'Diseñador UX/UI', descripcion: 'Diseñador de experiencia de usuario', salario_base: 1000 },
    { nombre: 'Product Owner', descripcion: 'Dueño del producto y backlog', salario_base: 1600 },
    { nombre: 'Analista de RRHH', descripcion: 'Analista de recursos humanos', salario_base: 900 },
    { nombre: 'Gerente de RRHH', descripcion: 'Gestor de recursos humanos', salario_base: 1700 },
    { nombre: 'Reclutador', descripcion: 'Especialista en reclutamiento', salario_base: 850 },
    { nombre: 'Contador', descripcion: 'Contador general', salario_base: 1000 },
    { nombre: 'Auditor Financiero', descripcion: 'Auditor de finanzas', salario_base: 1300 },
    { nombre: 'Gerente de Finanzas', descripcion: 'Gestor financiero', salario_base: 1900 },
    { nombre: 'Especialista en Marketing', descripcion: 'Especialista en marketing digital', salario_base: 950 },
    { nombre: 'Gerente de Marketing', descripcion: 'Gestor de marketing', salario_base: 1650 },
    { nombre: 'Ejecutivo de Ventas', descripcion: 'Ejecutivo de ventas', salario_base: 750 },
    { nombre: 'Gerente de Ventas', descripcion: 'Gestor de ventas', salario_base: 1750 },
];

const departamentos = [
    'Tecnología',
    'Recursos Humanos',
    'Finanzas',
    'Marketing',
    'Ventas',
];

// Mapeo de cargos a departamentos
const cargoDepartamentoMap: { [key: string]: string } = {};
cargos.forEach(cargo => {
    if (['Desarrollador Senior', 'Desarrollador Junior', 'Analista de Sistemas', 'Gerente de Proyecto', 'Arquitecto de Software', 'QA Engineer', 'DevOps Engineer', 'Scrum Master', 'Diseñador UX/UI', 'Product Owner'].includes(cargo.nombre)) {
        cargoDepartamentoMap[cargo.nombre] = 'Tecnología';
    } else if (['Analista de RRHH', 'Gerente de RRHH', 'Reclutador'].includes(cargo.nombre)) {
        cargoDepartamentoMap[cargo.nombre] = 'Recursos Humanos';
    } else if (['Contador', 'Auditor Financiero', 'Gerente de Finanzas'].includes(cargo.nombre)) {
        cargoDepartamentoMap[cargo.nombre] = 'Finanzas';
    } else if (['Especialista en Marketing', 'Gerente de Marketing'].includes(cargo.nombre)) {
        cargoDepartamentoMap[cargo.nombre] = 'Marketing';
    } else if (['Ejecutivo de Ventas', 'Gerente de Ventas'].includes(cargo.nombre)) {
        cargoDepartamentoMap[cargo.nombre] = 'Ventas';
    }
});

const nombres = [
    'Juan', 'María', 'Carlos', 'Ana', 'Pedro', 'Laura', 'Miguel', 'Sofía',
    'Roberto', 'Elena', 'Fernando', 'Carmen', 'Javier', 'Isabel', 'Ricardo',
    'Patricia', 'Luis', 'Teresa', 'Andrés', 'Beatriz', 'Diego', 'Claudia',
    'Sergio', 'Marta', 'Alejandro', 'Lucía', 'Daniel', 'Paula', 'Raúl',
    'Silvia', 'Adrián', 'Natalia', 'David', 'Cristina', 'Pablo', 'Eva',
    'Jorge', 'Sara', 'Antonio', 'Mónica', 'Francisco', 'Victoria', 'Manuel',
    'Rosa', 'Ángel', 'Dolores', 'José', 'Pilar', 'Vicente', 'Mercedes',
    'Rafael', 'Inmaculada', 'Jesús', 'Concepción', 'Miguel Ángel', 'Antonia',
];

const apellidos = [
    'García', 'Rodríguez', 'González', 'Fernández', 'López', 'Martínez',
    'Sánchez', 'Pérez', 'Gómez', 'Martín', 'Jiménez', 'Ruiz', 'Hernández',
    'Díaz', 'Moreno', 'Muñoz', 'Álvarez', 'Romero', 'Alonso', 'Gutiérrez',
    'Navarro', 'Torres', 'Domínguez', 'Gil', 'Ramos', 'Serrano', 'Blanco',
    'Molina', 'Morales', 'Suárez', 'Ortega', 'Delgado', 'Castro', 'Ortiz',
    'Rubio', 'Marín', 'Vargas', 'Iglesias', 'Sanz', 'Cortés', 'Castillo',
    'Prieto', 'Flores', 'Cabrera', 'Calvo', 'Peña', 'Reyes', 'Lara',
];

function randomItem<T>(array: T[]): T {
    return array[Math.floor(Math.random() * array.length)];
}

function randomPhone(): string {
    // Teléfonos de Ecuador: 10 dígitos, todos empiezan con 09 (celulares)
    const prefijo = '09';
    const resto = Math.floor(Math.random() * 10000000).toString().padStart(7, '0');
    return prefijo + resto;
}

function randomCedula(): string {
    // Cédula ecuatoriana: 10 dígitos, empieza con 17 o 09
    const prefijos = ['17', '09'];
    const prefijo = randomItem(prefijos);
    const resto = Math.floor(Math.random() * 100000000).toString().padStart(8, '0');
    return prefijo + resto;
}

function randomEmail(nombre: string, apellido: string): string {
    const dominios = ['gmail.com', 'hotmail.com', 'yahoo.com', 'outlook.com', 'empresa.com'];
    return `${nombre.toLowerCase()}.${apellido.toLowerCase()}@${randomItem(dominios)}`;
}

function randomSalary(): number {
    // Salario en dólares, valores racionales para Ecuador ($400 - $2000)
    return Math.floor(Math.random() * 1600) + 400;
}

async function seed() {
    await dataSource.initialize();
    console.log('Conectado a la base de datos');

    const cargoRepo = dataSource.getRepository(Cargo);
    const departamentoRepo = dataSource.getRepository(Departamento);
    const empleadoRepo = dataSource.getRepository(Empleado);

    // Limpiar datos existentes usando query runner con CASCADE
    const queryRunner = dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();
    
    try {
        // Limpiar tablas con foreign keys primero (en orden inverso de dependencia)
        await queryRunner.query('TRUNCATE TABLE "vacaciones" CASCADE');
        await queryRunner.query('TRUNCATE TABLE "usuario" CASCADE');
        await queryRunner.query('TRUNCATE TABLE "permisos" CASCADE');
        await queryRunner.query('TRUNCATE TABLE "nomina" CASCADE');
        await queryRunner.query('TRUNCATE TABLE "historial_laboral" CASCADE');
        await queryRunner.query('TRUNCATE TABLE "evaluacion" CASCADE');
        await queryRunner.query('TRUNCATE TABLE "asistencia" CASCADE');
        await queryRunner.query('TRUNCATE TABLE "empleado" CASCADE');
        await queryRunner.query('TRUNCATE TABLE "cargo" CASCADE');
        await queryRunner.query('TRUNCATE TABLE "departamento" CASCADE');
        await queryRunner.commitTransaction();
        console.log('Tablas limpiadas');
    } catch (error) {
        await queryRunner.rollbackTransaction();
        throw error;
    } finally {
        await queryRunner.release();
    }

    // Insertar cargos
    const cargoEntities = cargos.map(cargo => ({
        nombre: cargo.nombre,
        descripcion: cargo.descripcion,
        salario_base: cargo.salario_base,
        estado: 'Activo'
    }));
    await cargoRepo.save(cargoEntities);
    console.log(`Insertados ${cargoEntities.length} cargos`);

    // Insertar departamentos
    const departamentoEntities = departamentos.map(nombre => ({ nombre }));
    await departamentoRepo.save(departamentoEntities);
    console.log(`Insertados ${departamentoEntities.length} departamentos`);

    // Obtener IDs de cargos y departamentos
    const allCargos = await cargoRepo.find();
    const allDepartamentos = await departamentoRepo.find();

    // Insertar 100 empleados
    const empleados: Partial<Empleado>[] = [];
    for (let i = 0; i < 100; i++) {
        const nombre = randomItem(nombres);
        const apellido = randomItem(apellidos);
        const cargo = randomItem(allCargos);
        
        // Asignar departamento basado en el cargo
        const nombreDepartamento = cargoDepartamentoMap[cargo.nombre] || 'Tecnología';
        const departamento = allDepartamentos.find(d => d.nombre === nombreDepartamento)!;

        empleados.push({
            nombre,
            apellido,
            telefono: randomPhone(),
            cedula: randomCedula(),
            correo: randomEmail(nombre, apellido),
            salario: randomSalary(),
            cargo,
            departamento,
        });
    }

    await empleadoRepo.save(empleados);
    console.log(`Insertados ${empleados.length} empleados`);

    // Obtener empleados insertados con relaciones
    const allEmpleados = await empleadoRepo.find({
        relations: {
            cargo: true,
            departamento: true
        }
    });

    // Insertar asistencias (últimos 20 días para cada empleado)
    const asistenciaRepo = dataSource.getRepository(Asistencia);
    const asistencias: Partial<Asistencia>[] = [];
    const estadosAsistencia = ['Presente', 'Ausente', 'Tarde', 'Justificado'];
    
    for (const empleado of allEmpleados) {
        for (let i = 0; i < 20; i++) {
            const fecha = new Date();
            fecha.setDate(fecha.getDate() - i);
            
            const horaEntrada = Math.random() > 0.1 
                ? `08:${String(Math.floor(Math.random() * 30) + 30).padStart(2, '0')}:00`
                : undefined;
            const horaSalida = Math.random() > 0.1 
                ? `17:${String(Math.floor(Math.random() * 30)).padStart(2, '0')}:00`
                : undefined;
            
            asistencias.push({
                fecha,
                hora_entrada: horaEntrada as any,
                hora_salida: horaSalida as any,
                estado: randomItem(estadosAsistencia),
                empleado,
            });
        }
    }
    await asistenciaRepo.save(asistencias);
    console.log(`Insertados ${asistencias.length} registros de asistencia`);

    // Insertar evaluaciones (2-3 por empleado)
    const evaluacionRepo = dataSource.getRepository(Evaluacion);
    const evaluaciones: Partial<Evaluacion>[] = [];
    
    for (const empleado of allEmpleados) {
        const numEvaluaciones = Math.floor(Math.random() * 2) + 2;
        for (let i = 0; i < numEvaluaciones; i++) {
            const fecha = new Date();
            fecha.setMonth(fecha.getMonth() - i * 6);
            
            evaluaciones.push({
                fecha,
                calificacion: Math.floor(Math.random() * 30) + 70,
                observacion: ['Excelente desempeño', 'Buen trabajo', 'Necesita mejorar', 'Cumple expectativas'][Math.floor(Math.random() * 4)],
                empleado,
            });
        }
    }
    await evaluacionRepo.save(evaluaciones);
    console.log(`Insertados ${evaluaciones.length} evaluaciones`);

    // Insertar historial laboral (1-2 cambios por empleado)
    const historialRepo = dataSource.getRepository(HistorialLaboral);
    const historiales: Partial<HistorialLaboral>[] = [];
    
    for (const empleado of allEmpleados) {
        if (Math.random() > 0.5) {
            const fecha = new Date();
            fecha.setFullYear(fecha.getFullYear() - 1);
            
            // Seleccionar un cargo anterior diferente al actual
            const cargoActual = empleado.cargo.nombre;
            const cargosDisponibles = allCargos.filter(c => c.nombre !== cargoActual);
            const cargoAnterior = randomItem(cargosDisponibles);
            
            historiales.push({
                fecha,
                cargo_anterior: cargoAnterior.nombre,
                cargo_nuevo: empleado.cargo.nombre,
                empleado,
            });
        }
    }
    await historialRepo.save(historiales);
    console.log(`Insertados ${historiales.length} registros de historial laboral`);

    // Insertar nómina (últimos 6 meses para cada empleado)
    const nominaRepo = dataSource.getRepository(Nomina);
    const nominas: Partial<Nomina>[] = [];
    const currentYear = new Date().getFullYear();
    
    for (const empleado of allEmpleados) {
        for (let mes = 1; mes <= 6; mes++) {
            const sueldoBase = empleado.salario || 1000;
            const bonos = Math.floor(Math.random() * 200);
            const descuentos = Math.floor(Math.random() * 100);
            
            nominas.push({
                mes,
                anio: currentYear,
                sueldo_base: sueldoBase,
                bonos,
                descuentos,
                total: sueldoBase + bonos - descuentos,
                empleado,
            });
        }
    }
    await nominaRepo.save(nominas);
    console.log(`Insertados ${nominas.length} registros de nómina`);

    // Insertar permisos (1-3 por empleado)
    const permisosRepo = dataSource.getRepository(Permisos);
    const permisosList: Partial<Permisos>[] = [];
    const estadosPermiso = ['Pendiente', 'Aprobado', 'Rechazado'];
    
    for (const empleado of allEmpleados) {
        const numPermisos = Math.floor(Math.random() * 3);
        for (let i = 0; i < numPermisos; i++) {
            const fechaInicio = new Date();
            fechaInicio.setDate(fechaInicio.getDate() - Math.floor(Math.random() * 90));
            const fechaFin = new Date(fechaInicio);
            fechaFin.setDate(fechaFin.getDate() + Math.floor(Math.random() * 3) + 1);
            
            permisosList.push({
                motivo: ['Cita médica', 'Asunto personal', 'Familiar enfermo', 'Trámite'][Math.floor(Math.random() * 4)],
                fecha_inicio: fechaInicio,
                fecha_fin: fechaFin,
                estado: randomItem(estadosPermiso),
                empleado,
            });
        }
    }
    await permisosRepo.save(permisosList);
    console.log(`Insertados ${permisosList.length} permisos`);

    // Insertar usuarios (1 por empleado, roles variados)
    const usuarioRepo = dataSource.getRepository(Usuario);
    const usuarios: Partial<Usuario>[] = [];
    const roles = ['admin', 'empleado', 'gerente', 'rh'];
    
    for (const empleado of allEmpleados) {
        usuarios.push({
            username: `${empleado.nombre.toLowerCase()}.${empleado.apellido.toLowerCase()}.${empleado.id_empleado}`,
            password: 'hashed_password_123',
            rol: randomItem(roles),
            empleado,
        });
    }
    await usuarioRepo.save(usuarios);
    console.log(`Insertados ${usuarios.length} usuarios`);

    // Insertar vacaciones (1-2 por empleado)
    const vacacionesRepo = dataSource.getRepository(Vacaciones);
    const vacacionesList: Partial<Vacaciones>[] = [];
    
    for (const empleado of allEmpleados) {
        if (Math.random() > 0.3) {
            const fechaInicio = new Date();
            fechaInicio.setDate(fechaInicio.getDate() - Math.floor(Math.random() * 180));
            const fechaFin = new Date(fechaInicio);
            fechaFin.setDate(fechaFin.getDate() + Math.floor(Math.random() * 10) + 5);
            
            vacacionesList.push({
                fecha_inicio: fechaInicio,
                fecha_fin: fechaFin,
                motivo: 'Vacaciones anuales',
                estado: randomItem(['Pendiente', 'Aprobado', 'Rechazado']),
                empleado,
            });
        }
    }
    await vacacionesRepo.save(vacacionesList);
    console.log(`Insertados ${vacacionesList.length} registros de vacaciones`);

    await dataSource.destroy();
    console.log('Seed completado exitosamente');
}

seed().catch(error => {
    console.error('Error durante el seed:', error);
    process.exit(1);
});
