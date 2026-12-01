import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse } from '@nestjs/swagger';
import { HealthResponseDto } from './dto/health-response.dto';
import { HealthService } from './health.service';

@Controller('health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get('/live')
  @ApiOkResponse({ type: HealthResponseDto })
  health(): HealthResponseDto {
    return this.healthService.health();
  }
}
