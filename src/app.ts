import "reflect-metadata"

import express, { Request, Response } from 'express';
import { myDataSource } from "./app-data-source";
import { Produto } from "./entity/produto";

myDataSource.initialize().then(async () => {

    const app = express();
    const port = 3000;

    app.use(express.json());

    app.get("/api/produtos", async function (req: Request, res: Response) {
        const produtos = await myDataSource.getRepository(Produto).find()
        res.json(produtos)
    })

    app.get("/api/produtos/:id", async function (req: Request, res: Response) {
        const results = await myDataSource.getRepository(Produto).findOneBy({
            id: parseInt(req.params.id),
        })
        return res.send(results)
    })

    app.post("/api/produtos", async function (req: Request, res: Response) {
        const produto = await myDataSource.getRepository(Produto).create(req.body)
        const results = await myDataSource.getRepository(Produto).save(produto)
        return res.send(results)
    })

    app.put("/api/produtos/:id", async function (req: Request, res: Response) {
        const produto = await myDataSource.getRepository(Produto).findOneBy({
            id: parseInt(req.params.id),
        })
        if(produto) {
            myDataSource.getRepository(Produto).merge(produto, req.body)
            const results = await myDataSource.getRepository(Produto).save(produto)
            return res.send(results)
        }
        else {
            return res.status(404).send("Produto nao encontrado!");
        }
    })

    app.delete("/api/produtos/:id", async function (req: Request, res: Response) {
        const results = await myDataSource.getRepository(Produto).delete(req.params.id)
        return res.send(results)
    })


    app.listen(port, () => {
        console.log(`Servidor rodando em http://localhost:${port}`);
    });

}).catch((error) => console.log(error));
