//when anything goes wrong, it builds an error response

export default function errorHandler (err,req, res, next) {
    let status = err.status || 500; //500 is SERVER ERROR
    let message = err.message; 

    if (err.type === 'entity.parse.failed') {
        status = 400;
        message = 'Invalid JSON in request body'
    }

    // add other Common PostgreSQL errors if time allows

    res.status(status).json({ error: message });
};