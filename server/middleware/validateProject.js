//the client sent in bad data like an invalid data type or invalid URL
//400 error message is a bad request meaning server couldnt understand or process the input or data that was sent in

const STATUSES = ['in-progress', 'complete']; 

const badRequest = (message) => Object.assign(new Error(message), { status: 400 });

export default function validateProject(req, res, next) {
  const { title, description, status, github_url } = req.body ?? {}; //to make sure we dont return something that is undefined OR empty

  if (!title?.trim() || !description?.trim()) {
    return next(badRequest('Title and description are required'));
  }
  if (!STATUSES.includes(status)) {
    return next(badRequest(`Status must be one of: ${STATUSES.join(', ')}`));
  }
  if (github_url) {
    try { new URL(github_url); }
    catch { return next(badRequest('GitHub URL is not valid')); } //this returns if try fails
  }
  next();
};