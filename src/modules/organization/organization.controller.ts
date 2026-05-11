import {
    Controller,
    Get,
    Post,
    Body,
    Param,
    Patch,
    Delete,
} from '@nestjs/common';
import {
    ApiTags,
    ApiOperation,
    ApiResponse,
} from '@nestjs/swagger';
import { OrganizationService } from './organization.service';
import { CreateOrganizationDto } from './dto/create-organization.dto';
import { UpdateOrganizationDto } from './dto/update-organization.dto';


@ApiTags('Organization')
@Controller({
    path: 'organizations',
    version: '1',
})
export class OrganizationController {
    constructor(private service: OrganizationService) { }

    @Post()
    @ApiOperation({ summary: 'Create organization' })
    @ApiResponse({ status: 201, description: 'Created successfully' })
    create(@Body() dto: CreateOrganizationDto) {
        return this.service.create(dto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all organizations' })
    findAll() {
        return this.service.findAll();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get organization by ID' })
    findOne(@Param('id') id: string) {
        return this.service.findOne(id);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Update organization' })
    update(@Param('id') id: string, @Body() dto: UpdateOrganizationDto) {
        return this.service.update(id, dto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete organization' })
    remove(@Param('id') id: string) {
        return this.service.remove(id);
    }
}