import type { NextFunction, Request, Response } from 'express';
import * as pecasService from '../services/pecas.service.js';
import { normalizarCodigo } from '../utils/normalizarCodigo.js';

const SLUG_REGEX = /^[a-z0-9-]+$/;

export async function listar(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { veiculoId, ano, codigo, categoria } = req.query;

    if (typeof codigo === 'string' && codigo.trim() !== '') {
      const normalizado = normalizarCodigo(codigo);

      if (normalizado.length < 2) {
        res.status(400).json({
          erro: 'Informe um código com pelo menos 2 letras ou números.',
        });
        return;
      }

      const pecas = await pecasService.listarCatalogo({ codigo });
      res.json(pecas);
      return;
    }

    let categoriaSlug: string | undefined;
    if (typeof categoria === 'string' && categoria.trim() !== '') {
      categoriaSlug = categoria.trim().toLowerCase();

      if (!SLUG_REGEX.test(categoriaSlug)) {
        res.status(400).json({
          erro: 'Parâmetro categoria inválido.',
        });
        return;
      }
    }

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
        categoria: categoriaSlug,
      });
      res.json(pecas);
      return;
    }

    const pecas = await pecasService.listarCatalogo({
      categoria: categoriaSlug,
    });
    res.json(pecas);
  } catch (error) {
    next(error);
  }
}