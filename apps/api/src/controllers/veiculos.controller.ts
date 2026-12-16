import type { NextFunction, Request, Response } from 'express';
import * as veiculosService from '../services/veiculos.service.js';

export async function listar(
  _req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const veiculos = await veiculosService.listarDisponiveis();
    res.json(veiculos);
  } catch (error) {
    next(error);
  }
}