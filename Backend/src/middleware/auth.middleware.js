export function authmiddleware(req, res, next) {
    const userid = req.headers.userid;
    if (!userid) return res.status(401).json({ message: "unauthorised" });

    req.userid = userid;
    next();
}

export function validateNotification(req, res, next) {
    const { title, message } = req.body;
    if (!title, !message) return res.status(400).json({ message: "Title and message required" })

}