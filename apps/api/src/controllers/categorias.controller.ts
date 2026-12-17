import type { NextFunction, Request, Response } from 'express';
import * as categoriasService from '../services/categorias.service.js';

export async function listar(
  _req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const categorias = await categoriasService.listarDisponiveis();
    res.json(categorias);
  } catch (error) {
    next(error);
  }
}