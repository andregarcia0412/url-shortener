import { Injectable } from '@nestjs/common';
import { HealthResponseDto } from './dto/health-response.dto';

@Injectable()
export class HealthService {
  health(): HealthResponseDto {
    const uptime = process.uptime();
    return new HealthResponseDto(
      'ok',
      uptime,
      new Date(Date.now() - uptime * 1000).toISOString(),
    );
  }
}
