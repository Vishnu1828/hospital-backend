import { Injectable, NotFoundException } from '@nestjs/common';
import { OrganizationRepository } from './organization.repository';
import { CreateOrganizationDto } from './dto/create-organization.dto';
import { UpdateOrganizationDto } from './dto/update-organization.dto';

@Injectable()
export class OrganizationService {
    constructor(private repo: OrganizationRepository) { }

    create(dto: CreateOrganizationDto) {
        return this.repo.create(dto);
    }

    findAll() {
        return this.repo.findAll();
    }

    async findOne(id: string) {
        const org = await this.repo.findById(id);
        if (!org) throw new NotFoundException('Organization not found');
        return org;
    }

    async update(id: string, dto: UpdateOrganizationDto) {
        await this.findOne(id);
        return this.repo.update(id, dto);
    }

    async remove(id: string) {
        await this.findOne(id);
        return this.repo.delete(id);
    }
}