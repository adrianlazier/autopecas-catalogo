import type { NextFunction, Request, Response } from "express";

export function errorHandler(
    error: unknown,
    _req: Request,
    res: Response,
    _next: NextFunction,
) {
    console.error('[API Error]:', error);

    res.status(500).json({
        erro: 'Erro interno do servidor',
    });
}