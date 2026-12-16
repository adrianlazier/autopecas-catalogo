import type { NextFunction, Request, Response } from 'express';
import * as pecasService from '../services/pecas.service.js';

export async function listar(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { veiculoId, ano } = req.query;

    const temVeiculo = veiculoId !== undefined && veiculoId !== '';
    const temAno = ano !== undefined && ano !== '';

    if (temVeiculo !== temAno) {
      res.status(400).json({
        erro: 'Informe veiculoId e ano juntos para filtrar por veículo.',
      });
      return;
    }

    if (temVeiculo && temAno) {
      const veiculoIdNum = Number(veiculoId);
      const anoNum = Number(ano);

      if (
        !Number.isInteger(veiculoIdNum) ||
        veiculoIdNum <= 0 ||
        !Number.isInteger(anoNum) ||
        anoNum < 1950 ||
        anoNum > 2100
      ) {
        res.status(400).json({
          erro: 'Parâmetros veiculoId ou ano inválidos.',
        });
        return;
      }

      const pecas = await pecasService.listarCatalogo({
        veiculoId: veiculoIdNum,
        ano: anoNum,
      });
      res.json(pecas);
      return;
    }

    const pecas = await pecasService.listarCatalogo();
    res.json(pecas);
  } catch (error) {
    next(error);
  }
}