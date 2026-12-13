//controllers are groups of functions that handle incoming HTTP requests, coordinate data logic, and send back the response
//file can only have one default export - all functions go in one object


//creates 404 error if project is not found
const projectNotFound = () =>
  Object.assign(new Error('Project not found'), { status: 404 });


//placeholder functions for 
//async = will execute in the background and return when it is done
const getProjects = async (req, res, next) => {
  try {
    const { category, status} = req.query;
    // ADD query PostgreSQL using these filters
    res.json([]);
  } catch (err) {
    next(err); //passes the error to Express, which skips the rest of the routes and sends it to errorHandler.js. The controller never builds an error response itself
  }
};

const getProject = async (req, res, next) => {
  try {
    const project = null; // ADD query by req.params.id
    if (!project) throw projectNotFound();
    res.json(project);
  } catch (err) {
    next(err);
  }
};

const createProject = async (req, res, next) => {
  try {
    // TODO: insert into PostgreSQL
    res.status(201).json({ id: 1, ...req.body });
  } catch (err) {
    next(err);
  }
};

const updateProject = async (req, res, next) => {
  try {
    // TODO: update, and throw projectNotFound() if no row matched
    res.json({ id: Number(req.params.id), ...req.body });
  } catch (err) {
    next(err);
  }
};

const deleteProject = async (req, res, next) => {
  try {
    // TODO: delete, and throw projectNotFound() if no row matched
    res.status(204).end();
  } catch (err) {
    next(err);
  }
};

export default { getProjects, getProject, createProject, updateProject, deleteProject };
