import type { NextApiRequest, NextApiResponse } from "next";

type Data = {
    name: string
    alamat: string
}

export default function handler(
    req: NextApiRequest,
    res: NextApiResponse<Data>
) { 
    res.status(200).json({name: "Dhanisa Putri", alamat:"jl. risol matcha no 2" })
}