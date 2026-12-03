import jwt from "jsonwebtoken"

function protect(req, res, next) {
    const header = req.headers.authorization;
}