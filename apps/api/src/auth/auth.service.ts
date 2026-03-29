import {
  Injectable,
  UnauthorizedException,
  ConflictException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto } from './dto/login.dto';
import { CreateAdminDto } from './dto/create-admin.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
  ) {}

  async login(dto: LoginDto) {
    const admin = await this.prisma.admin_users.findUnique({
      where: { email: dto.email.toLowerCase().trim() },
    });

    if (!admin || !admin.is_active) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const valid = await bcrypt.compare(dto.password, admin.password_hash);
    if (!valid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    await this.prisma.admin_users.update({
      where: { id: admin.id },
      data: { last_login_at: new Date() },
    });

    const payload = { sub: admin.id, email: admin.email, role: admin.role };
    const accessToken = this.jwt.sign(payload);

    return {
      accessToken,
      admin: {
        id: admin.id,
        email: admin.email,
        name: admin.full_name,
        role: admin.role,
      },
    };
  }

  async createAdmin(dto: CreateAdminDto) {
    const existing = await this.prisma.admin_users.findUnique({
      where: { email: dto.email.toLowerCase().trim() },
    });
    if (existing) {
      throw new ConflictException('Email already registered');
    }

    const rounds = this.config.get<number>('BCRYPT_ROUNDS', 12);
    const hash = await bcrypt.hash(dto.password, rounds);

    const admin = await this.prisma.admin_users.create({
      data: {
        email: dto.email.toLowerCase().trim(),
        password_hash: hash,
        full_name: dto.name,
        role: (dto.role as any) ?? 'STAFF',
        updated_at: new Date(),
      } as any,
    });

    return { id: admin.id, email: admin.email, name: admin.full_name, role: admin.role };
  }

  async validateById(id: string) {
    const admin = await this.prisma.admin_users.findUnique({
      where: { id },
      select: { id: true, email: true, full_name: true, role: true, is_active: true },
    });
    if (!admin || !admin.is_active) return null;
    return admin;
  }
}
