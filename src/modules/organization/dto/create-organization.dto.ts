import { ApiProperty } from '@nestjs/swagger';
import { OrganizationType } from '@prisma/client';
import { IsEnum, IsString } from 'class-validator';

export class CreateOrganizationDto {
    @ApiProperty({
        example: 'Apollo Hospital',
    })
    @IsString()
    name: string;

    @ApiProperty({
        enum: OrganizationType,
        example: OrganizationType.HOSPITAL,
    })
    @IsEnum(OrganizationType)
    type: OrganizationType;
}