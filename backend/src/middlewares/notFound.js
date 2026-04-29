const notfound = (req, res, next) => {
    const err = new Error("Page/Resource Not found");
    err.status = 404;
    next(err);
};

export default notfound;

