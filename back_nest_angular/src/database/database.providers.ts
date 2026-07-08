import { Provider } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { ConfigService } from 'src/config/config.service';

export const databaseProvider: Provider[] = [
  {
    provide: 'DATA_SOURCE',
    useFactory: async (configService: ConfigService): Promise<DataSource> => {
      return new DataSource({
        type: 'postgres',
        host: configService.get('HOST'),
        port: parseInt(configService.get('PORT')),
        username: configService.get('USERNAME'),
        password: configService.get('PASSWORD'),
        database: configService.get('DATABASE'),
        entities: ['src/**/*.entity.ts'],
        migrations: ['src/database/migrations/*.ts'],
        synchronize: false,
      });
    },
    inject: [ConfigService],
  },
];
