import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class FilesService {
  constructor(private prisma: PrismaService) {}

  async create(fileData: {
    filename: string;
    originalName: string;
    mimeType: string;
    size: number;
    path: string;
    expenseId: string;
  }) {
    return this.prisma.file.create({
      data: fileData,
    });
  }

  async findByExpense(expenseId: string) {
    return this.prisma.file.findMany({
      where: { expenseId },
    });
  }

  async remove(id: string) {
    return this.prisma.file.delete({
      where: { id },
    });
  }
}
