import type { NextFunction, Request, Response } from 'express';
import * as pecasService from '../services/pecas.service.js';

export async function listar(
  _req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const pecas = await pecasService.listarCatalogo();
    res.json(pecas);
  } catch (error) {
    next(error);
  }
}