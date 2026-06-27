import { Prisma, ReportCategory, ReportStatus } from '@prisma/client';
import { Router } from 'express';
import { prisma } from '../lib/prisma.js';

const router = Router();
const categoryValues = new Set(Object.values(ReportCategory));
const statusValues = new Set(Object.values(ReportStatus));

router.post('/', async (req, res, next) => {
  try {
    const {
      latitude,
      longitude,
      category,
      description,
      imageUrl,
      assignedToId,
    } = req.body ?? {};

    const parsedLatitude = Number(latitude);
    const parsedLongitude = Number(longitude);

    if (!Number.isFinite(parsedLatitude) || !Number.isFinite(parsedLongitude)) {
      return res.status(400).json({ message: 'latitude and longitude are required' });
    }

    if (typeof category !== 'string' || !categoryValues.has(category as ReportCategory)) {
      return res.status(400).json({ message: 'category is invalid' });
    }

    if (typeof description !== 'string' || description.trim().length === 0) {
      return res.status(400).json({ message: 'description is required' });
    }

    const report = await prisma.report.create({
      data: {
        latitude: parsedLatitude,
        longitude: parsedLongitude,
        category: category as ReportCategory,
        description: description.trim(),
        imageUrl: typeof imageUrl === 'string' && imageUrl.trim().length > 0 ? imageUrl.trim() : null,
        assignedToId: typeof assignedToId === 'string' && assignedToId.length > 0 ? assignedToId : null,
      },
      include: {
        assignedTo: true,
      },
    });

    return res.status(201).json(report);
  } catch (error) {
    return next(error);
  }
});

router.get('/', async (req, res, next) => {
  try {
    const { category, status } = req.query;
    const where: Prisma.ReportWhereInput = {};

    if (typeof category === 'string' && categoryValues.has(category as ReportCategory)) {
      where.category = category as ReportCategory;
    }

    if (typeof status === 'string' && statusValues.has(status as ReportStatus)) {
      where.status = status as ReportStatus;
    }

    const reports = await prisma.report.findMany({
      where,
      include: {
        assignedTo: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return res.json({ data: reports });
  } catch (error) {
    return next(error);
  }
});

router.patch('/:id/status', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body ?? {};

    if (typeof status !== 'string' || !statusValues.has(status as ReportStatus)) {
      return res.status(400).json({ message: 'status is invalid' });
    }

    const updatedReport = await prisma.report.update({
      where: { id },
      data: { status: status as ReportStatus },
      include: {
        assignedTo: true,
      },
    });

    return res.json(updatedReport);
  } catch (error) {
    return next(error);
  }
});

export default router;