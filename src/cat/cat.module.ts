import { Module } from '@nestjs/common';
import { ControllerModule } from '../controller/controller.module';
import { CatController } from './cat.controller';
import { CatService } from './cat.service';

@Module({
  imports: [ControllerModule],
  controllers: [CatController],
  providers: [CatService]
})
export class CatModule {}
