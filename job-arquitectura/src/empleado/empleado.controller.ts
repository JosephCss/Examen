import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { EmpleadoService } from './empleado.service';
import { ApiTags } from 'node_modules/@nestjs/swagger/dist/decorators/api-use-tags.decorator';
import { ApiOperation } from 'node_modules/@nestjs/swagger/dist/decorators/api-operation.decorator';
import { ApiResponse } from 'node_modules/@nestjs/swagger/dist/decorators/api-response.decorator';

@ApiTags('empleados')
@Controller('empleado')
export class EmpleadoController {

    constructor(private empleadoService: EmpleadoService){}
    @ApiOperation({ summary: 'Listar todos los empleados' })
    @ApiResponse({ status: 200, description: 'Lista de empleados obtenida exitosamente.' })
    @Get()
    async funListar(){
        let empleados = await this.empleadoService.findAll();
        return empleados;
    }
    
    @ApiOperation({ summary: 'Registrar un nuevo empleado' })
    @ApiResponse({ status: 201, description: 'Empleado registrado exitosamente.' })
    @Post()
    async funRegistrar(@Body() emp){
        let respuesta = await this.empleadoService.create(emp);
        return respuesta;   
    }
    
    @ApiOperation({ summary: 'Mostrar un empleado específico' })
    @ApiResponse({ status: 200, description: 'Empleado obtenido exitosamente.' })
    @Get(':id')
    async funObtener(@Param('id') id){
        const empleado = await this.empleadoService.findOne(+id);
        if (!empleado) {
            return { error: 'Empleado no encontrado', statusCode: 404 };
        }
        return empleado;
    }

    @ApiOperation({ summary: 'Actualizar un empleado existente' })
    @ApiResponse({ status: 200, description: 'Empleado actualizado exitosamente.' })
    @Put(':id')
    async funActualizar(@Param('id') id, @Body() emp){
        const resultado = await this.empleadoService.update(+id, emp);
        if (!resultado) {
            return { error: 'Empleado no encontrado', statusCode: 404 };
        }
        return resultado;
    }
    
    @ApiOperation({ summary: 'Eliminar un empleado existente' })
    @ApiResponse({ status: 200, description: 'Empleado eliminado exitosamente.' })  
    @Delete(':id')
    async funEliminar(@Param('id') id){
        const resultado = await this.empleadoService.delete(+id);
        if (!resultado) {
            return { error: 'Empleado no encontrado', statusCode: 404 };
        }
        return resultado;
    }

}
